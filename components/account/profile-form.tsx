"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { checkUsernameAction, updateProfileAction } from "@/lib/account/actions";
import { BIO_MAX, profileSchema } from "@/lib/account/profile";
import { t } from "@/lib/design/tokens";
import {
  FieldLabel,
  inputClass,
  inputStyle,
  StatusMessage,
  SubmitButton,
  type Status,
} from "@/components/account/primitives";

export interface ProfileFormProps {
  initial: { name: string; username: string; bio: string; professionId: string };
  professions: { id: string; name: string }[];
}

export function ProfileForm({ initial, professions }: ProfileFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const [usernameNote, setUsernameNote] = useState<string | null>(null);
  const checkTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const checkSeq = useRef(0);

  const dirty = JSON.stringify(values) !== JSON.stringify(saved);

  function set<K extends keyof typeof values>(key: K, value: (typeof values)[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    setStatus(null);
  }

  function onUsernameChange(raw: string) {
    const value = raw.toLowerCase().replace(/\s+/g, "_");
    set("username", value);
    if (checkTimer.current) clearTimeout(checkTimer.current);
    if (value === saved.username) {
      setUsernameNote(null);
      return;
    }
    const seq = ++checkSeq.current;
    setUsernameNote("Checking…");
    checkTimer.current = setTimeout(async () => {
      const result = await checkUsernameAction(value, true).catch(() => null);
      if (seq !== checkSeq.current) return;
      setUsernameNote(
        !result ? null : result.status === "available" ? `/u/${result.username} is available` : result.message
      );
    }, 400);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = profileSchema.safeParse(values);
    if (!parsed.success) {
      setStatus({ kind: "error", message: parsed.error.issues[0]?.message ?? "Please check the form." });
      return;
    }
    setPending(true);
    const result = await updateProfileAction(values).catch(() => null);
    setPending(false);
    if (!result || !result.ok) {
      setStatus({ kind: "error", message: result?.error ?? "Could not save. Please try again." });
      return;
    }
    const next = {
      name: result.data.name,
      username: result.data.username,
      bio: result.data.bio ?? "",
      professionId: result.data.professionId ?? "",
    };
    setValues(next);
    setSaved(next);
    setUsernameNote(null);
    setStatus({ kind: "success", message: "Profile saved." });
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="profile-name">Display name</FieldLabel>
          <input
            id="profile-name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            maxLength={60}
            autoComplete="name"
            className={inputClass}
            style={inputStyle}
          />
        </div>
        <div>
          <FieldLabel htmlFor="profile-username">Username</FieldLabel>
          <div className="flex items-stretch" style={inputStyle}>
            <span className="flex items-center pl-4 text-[14px]" style={{ color: t.graphite }} aria-hidden>
              @
            </span>
            <input
              id="profile-username"
              value={values.username}
              onChange={(e) => onUsernameChange(e.target.value)}
              maxLength={30}
              autoCapitalize="none"
              spellCheck={false}
              aria-describedby="profile-username-note"
              className="w-full bg-transparent px-1 py-2.5 text-[14px] outline-none"
              style={{ color: t.ink }}
            />
          </div>
          <p id="profile-username-note" className="mt-1.5 text-[12px]" style={{ color: t.graphite }}>
            {usernameNote ?? "Changing it changes your profile link; old links stop working."}
          </p>
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="profile-profession">Profession</FieldLabel>
        <select
          id="profile-profession"
          value={values.professionId}
          onChange={(e) => set("professionId", e.target.value)}
          className={inputClass}
          style={inputStyle}
        >
          <option value="">Not specified</option>
          {professions.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-[12px]" style={{ color: t.graphite }}>
          Shown as a badge next to your stories.
        </p>
      </div>

      <div>
        <FieldLabel htmlFor="profile-bio">Bio</FieldLabel>
        <textarea
          id="profile-bio"
          value={values.bio}
          onChange={(e) => set("bio", e.target.value)}
          rows={3}
          maxLength={BIO_MAX}
          placeholder="e.g. Nurse from Kochi, B1 → B2, starting in Munich this spring."
          className={`${inputClass} resize-y`}
          style={inputStyle}
          aria-describedby="profile-bio-count"
        />
        <p id="profile-bio-count" className="mt-1.5 text-right font-mono-tag text-[11px]" style={{ color: t.graphite }}>
          {values.bio.length}/{BIO_MAX}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton pending={pending} disabled={!dirty}>
          Save profile
        </SubmitButton>
        {saved.username ? (
          <Link href={`/u/${saved.username}`} className="text-[13px] font-semibold" style={{ color: t.signal }}>
            View public profile →
          </Link>
        ) : null}
      </div>
      <StatusMessage status={status} />
    </form>
  );
}
