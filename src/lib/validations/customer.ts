import { z } from "zod";

export const customerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    mobile: z.string().min(10, "Mobile number must be at least 10 digits"),
    address: z.string().min(5, "Address must be at least 5 characters"),
});

export type CustomerFormValues = z.infer<typeof customerSchema>;
