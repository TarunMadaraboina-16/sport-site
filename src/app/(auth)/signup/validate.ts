import { z } from "zod";

export const SignUpSchema = z
  .object({
    email: z
      .string()
      .min(1, { message: "Email is required" })
      .email({ message: "Invalid email address" }),
    name: z.string().min(4, { message: "Must be at least 4 characters" }),
    password: z.string().min(8, {
      message: "Must be at least 8 characters",
    }),
    confirmPassword: z.string().min(8, {
      message: "Must be at least 8 characters",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type SignUpValues = z.infer<typeof SignUpSchema>;
