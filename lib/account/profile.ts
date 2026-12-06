import { z } from "zod";
import { displayNameSchema, usernameSchema } from "@/lib/auth/username";

export const BIO_MAX = 280;

/** The editable profile, shared by the account form and the server boundary. */
export const profileSchema = z.object({
  name: displayNameSchema,
  username: usernameSchema,
  bio: z
    .string()
    .trim()
    .max(BIO_MAX, `Bio must be at most ${BIO_MAX} characters`)
    .transform((v) => v || null),
  professionId: z
    .union([z.uuid(), z.literal("")])
    .transform((v) => v || null),
});

export type ProfileInput = z.input<typeof profileSchema>;
export type ProfileValues = z.output<typeof profileSchema>;

export const passwordSchema = z
  .string()
  .min(10, "Password must be at least 10 characters")
  .max(128, "Password must be at most 128 characters");

export const signUpSchema = z.object({
  name: displayNameSchema,
  username: usernameSchema,
  email: z.email("Enter a valid email").max(254),
  password: passwordSchema,
});
