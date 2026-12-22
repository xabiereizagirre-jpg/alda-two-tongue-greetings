import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  organization: z.string().trim().max(200).default(''),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(1).max(5000),
  trap: z.string().max(200).default(''),
});
