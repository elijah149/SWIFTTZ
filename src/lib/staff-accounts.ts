import { z } from "zod";

export const createStaffSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email().max(255),
  phone: z.string().trim().max(30).optional().default(""),
  password: z.string().min(8).max(72),
});
export type CreateStaffInput = z.infer<typeof createStaffSchema>;
