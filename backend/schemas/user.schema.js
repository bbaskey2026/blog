import { z } from "zod";

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, "Name is required"),
    bio: z.string().optional(),
  }),
});
