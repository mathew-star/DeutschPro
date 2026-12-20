import "server-only";
import { and, eq, inArray, isNotNull, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { pushDevices, userDailyActivity } from "@/db/schema";

/** Drizzle queries for reminder devices. Scheduling rules live in lib/push. */

export type PushDeviceRow = typeof pushDevices.$inferSelect;

export interface DeviceWrite {
  fid: string;
  secretHash: string;
  userId: string | null;
  timeZone: string;
  reminderMinute: number;
  lang: string;
  lastPracticeDay: string | null;
  streak: number;
  dueCount: number;
  engagedDay: string;
  nextSendAt: Date | null;
}

/**
 * Registers a browser, or takes over the row when the same installation
 * registers again (site data cleared): the new secret replaces the old one.
 */
export async function upsertDevice(input: DeviceWrite): Promise<string> {
  const [row] = await db
    .insert(pushDevices)
    .values(input)
    .onConflictDoUpdate({
      target: pushDevices.fid,
      set: {
        secretHash: input.secretHash,
        userId: sql`COALESCE(${input.userId}::uuid, ${pushDevices.userId})`,
        timeZone: input.timeZone,
        reminderMinute: input.reminderMinute,
        lang: input.lang,
        lastPracticeDay: input.lastPracticeDay,
        streak: input.streak,
        dueCount: input.dueCount,
        engagedDay: input.engagedDay,
        nextSendAt: input.nextSendAt,
        failureCount: 0,
      },
    })
    .returning({ id: pushDevices.id });
  if (!row) throw new Error("push device upsert returned no row");
  return row.id;
}

export async function findDevice(id: string) {
  const [row] = await db.select().from(pushDevices).where(eq(pushDevices.id, id)).limit(1);
  return row ?? null;
}

export async function updateDevice(id: string, patch: Partial<Omit<PushDeviceRow, "id" | "createdAt" | "updatedAt">>) {
  await db.update(pushDevices).set(patch).where(eq(pushDevices.id, id));
}

/** Another device row already holds this installation ID. */
export async function fidTakenByOther(fid: string, id: string): Promise<boolean> {
  const [row] = await db.select({ id: pushDevices.id }).from(pushDevices).where(eq(pushDevices.fid, fid)).limit(1);
  return row !== undefined && row.id !== id;
}

export async function deleteDevice(id: string) {
  await db.delete(pushDevices).where(eq(pushDevices.id, id));
}

export async function deleteDevices(ids: string[]) {
  if (ids.length === 0) return;
  await db.delete(pushDevices).where(inArray(pushDevices.id, ids));
}

// ── Dispatch ────────────────────────────────────────────────────────────────

const claimedRowSchema = z.object({
  id: z.string(),
  fid: z.string(),
  user_id: z.string().nullable(),
  profession_id: z.string().nullable(),
  time_zone: z.string(),
  reminder_minute: z.coerce.number(),
  lang: z.string(),
  last_practice_day: z.string().nullable(),
  engaged_day: z.string(),
  last_sent_day: z.string().nullable(),
  streak: z.coerce.number(),
  due_count: z.coerce.number(),
  failure_count: z.coerce.number(),
  scheduled_ms: z.coerce.number(),
});

export interface ClaimedDevice {
  id: string;
  fid: string;
  userId: string | null;
  professionId: string | null;
  timeZone: string;
  reminderMinute: number;
  lang: string;
  lastPracticeDay: string | null;
  engagedDay: string;
  lastSentDay: string | null;
  streak: number;
  dueCount: number;
  failureCount: number;
  scheduledAt: Date;
}

/**
 * Claims up to `limit` due devices for one dispatch run by pushing their
 * `next_send_at` out by a lease. SKIP LOCKED keeps overlapping runs apart; if
 * a run dies, the lease runs out and the next run picks the devices up again.
 */
export async function claimDueDevices(now: Date, limit: number, leaseMinutes: number): Promise<ClaimedDevice[]> {
  const result = await db.execute(sql`
    WITH due AS (
      SELECT p.id, p.next_send_at AS scheduled_at, u.profession_id
      FROM push_devices p
      LEFT JOIN "user" u ON u.id = p.user_id
      WHERE p.next_send_at IS NOT NULL AND p.next_send_at <= ${now.toISOString()}::timestamptz
      ORDER BY p.next_send_at
      LIMIT ${limit}
      FOR UPDATE OF p SKIP LOCKED
    )
    UPDATE push_devices d
    SET next_send_at = ${now.toISOString()}::timestamptz + make_interval(mins => ${leaseMinutes})
    FROM due
    WHERE d.id = due.id
    RETURNING
      d.id::text AS id,
      d.fid,
      d.user_id::text AS user_id,
      due.profession_id::text AS profession_id,
      d.time_zone,
      d.reminder_minute,
      d.lang,
      d.last_practice_day::text AS last_practice_day,
      d.engaged_day::text AS engaged_day,
      d.last_sent_day::text AS last_sent_day,
      d.streak,
      d.due_count,
      d.failure_count,
      (extract(epoch FROM due.scheduled_at) * 1000)::float8 AS scheduled_ms
  `);
  return z
    .array(claimedRowSchema)
    .parse(result.rows)
    .map((r) => ({
      id: r.id,
      fid: r.fid,
      userId: r.user_id,
      professionId: r.profession_id,
      timeZone: r.time_zone,
      reminderMinute: r.reminder_minute,
      lang: r.lang,
      lastPracticeDay: r.last_practice_day,
      engagedDay: r.engaged_day,
      lastSentDay: r.last_sent_day,
      streak: r.streak,
      dueCount: r.due_count,
      failureCount: r.failure_count,
      scheduledAt: new Date(r.scheduled_ms),
    }));
}

export interface DispatchOutcome {
  id: string;
  nextSendAt: Date | null;
  failureCount: number;
  /** Null keeps the stored value (the reminder will be retried). */
  lastSentDay: string | null;
}

/** Writes every outcome of a dispatch batch in one statement. */
export async function saveDispatchOutcomes(outcomes: DispatchOutcome[]) {
  if (outcomes.length === 0) return;
  const values = sql.join(
    outcomes.map(
      (o) =>
        sql`(${o.id}::uuid, ${o.nextSendAt?.toISOString() ?? null}::timestamptz, ${o.failureCount}::smallint, ${o.lastSentDay}::date)`
    ),
    sql`, `
  );
  await db.execute(sql`
    UPDATE push_devices AS d
    SET next_send_at = v.next_send_at,
        failure_count = v.failure_count,
        last_sent_day = COALESCE(v.last_sent_day, d.last_sent_day),
        updated_at = now()
    FROM (VALUES ${values}) AS v(id, next_send_at, failure_count, last_sent_day)
    WHERE d.id = v.id
  `);
}

/** "userId|day" for each pair where that account finished the challenge that day. */
export async function listPractisedUserDays(userIds: string[], days: string[]): Promise<Set<string>> {
  if (userIds.length === 0 || days.length === 0) return new Set();
  const rows = await db
    .select({ userId: userDailyActivity.userId, day: userDailyActivity.day })
    .from(userDailyActivity)
    .where(
      and(
        inArray(userDailyActivity.userId, userIds),
        inArray(userDailyActivity.day, days),
        isNotNull(userDailyActivity.score)
      )
    );
  return new Set(rows.map((r) => `${r.userId}|${r.day}`));
}
