import { z } from "zod";

export const CheckoutSchema = z.object({
  email: z.string().email("Enter a valid email"),
  phone: z
    .string()
    .min(7, "Enter a valid phone number")
    .max(20, "Enter a valid phone number"),
  firstName: z.string().min(2).max(40),
  lastName: z.string().min(2).max(40),
  address1: z.string().min(4).max(80),
  address2: z.string().max(80).optional().or(z.literal("")),
  city: z.string().min(2).max(60),
  state: z.string().min(2).max(60),
  postalCode: z.string().min(3).max(16),
  country: z.string().min(2).max(60),
  shippingSpeed: z.enum(["standard", "express"]),
});

export type CheckoutValues = z.infer<typeof CheckoutSchema>;

