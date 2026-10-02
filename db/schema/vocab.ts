import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { vocabCategoryTag } from "./enums";
import { professions } from "./professions";

/** `profession_id IS NULL` means general (non-profession) vocabulary. */
export const vocabItems = pgTable(
  "vocab_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    professionId: uuid("profession_id").references(() => professions.id, {
      onDelete: "set null",
    }),
    wordDe: text("word_de").notNull(),
    wordEn: text("word_en").notNull(),
    sentenceDe: text("sentence_de"),
    sentenceEn: text("sentence_en"),
    pronunciationIpa: text("pronunciation_ipa"),
    imageUrl: text("image_url"),
    categoryTag: vocabCategoryTag("category_tag").notNull().default("other"),
    sortOrder: integer("sort_order").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    index("idx_vocab_items_sort_order")
      .on(t.professionId, t.sortOrder)
      .where(sql`${t.professionId} IS NOT NULL`),
    index("idx_vocab_items_general_sort_order")
      .on(t.sortOrder)
      .where(sql`${t.professionId} IS NULL`),
  ]
);
