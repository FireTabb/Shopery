import { z } from "zod";

export const checkoutSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),

  companyName: z.string().trim().optional(),

  email: z.email("Invalid email address"),
  phone: z.string().trim().min(1, "Phone number is required"),

  streetAddress: z.string().trim().min(1, "Street address is required"),
  country: z.string().trim().min(1, "Country is required"),
  city: z.string().trim().min(1, "City is required"),
  zipCode: z.string().trim().min(1, "Zip code is required"),

  orderNotes: z.string().trim().optional(),

  paymentMethod: z.enum(["cash_on_delivery", "online"]),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;