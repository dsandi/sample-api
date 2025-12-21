import { z } from "zod";

export const CreateUserSchema = z.object({
  email: z.string().email(),
  status: z.enum(["active", "pending"]).default("active"),
});

export type CreateUserInput = z.infer<typeof CreateUserSchema>;
