import { z } from "zod";

export const blogSubmitSchema = z.object({
  title: z
    .string()
    .min(8, "Title must be at least 8 characters")
    .max(120, "Title must be under 120 characters"),
  bodyMarkdown: z
    .string()
    .min(120, "Story must be at least 120 characters")
    .max(20000, "Story must be under 20,000 characters"),
  professionTag: z.string().max(80).optional(),
  levelTag: z
    .union([
      z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]),
      z.literal(""),
    ])
    .optional(),
});

export const blogUpdateSchema = blogSubmitSchema.partial();

export const blogCommentSchema = z.object({
  postId: z.uuid(),
  body: z
    .string()
    .min(3, "Comment is too short")
    .max(2000, "Comment must be under 2,000 characters"),
});

export const blogUpvoteSchema = z.object({
  postId: z.uuid(),
});

export const blogViewSchema = z.object({
  postId: z.uuid(),
});

export type BlogSubmitInput = z.infer<typeof blogSubmitSchema>;
export type BlogCommentInput = z.infer<typeof blogCommentSchema>;
