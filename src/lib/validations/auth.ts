import {z} from 'zod';

 export const formSchema = z.object({
    name: z.string().min(2, "minimun 2 char is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().regex(/^[\+]?[1-9][\d]{0,15}$/, "Please enter a valid phone number"),
    address: z.string().optional()
  })

 export type FormData = z.infer<typeof formSchema>