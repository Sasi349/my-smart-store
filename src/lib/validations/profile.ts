
import * as z from 'zod';

export const profileSchema = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
    email: z.string().email({ message: 'Invalid email address.' }),
    mobile: z.string().min(10, { message: 'Mobile number must be at least 10 digits.' }),
    address: z.string().min(5, { message: 'Address must be at least 5 characters.' }),
    companyName: z.string().optional(),
    gstin: z.string().optional(),
    pan: z.string().optional(),
    accountNumber: z.string().optional(),
    accountName: z.string().optional(),
    avatar: z.string().optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
