import { z } from "zod";

const createAdmin = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email"),
    password: z
      .string({ required_error: "Password is required" })
      .min(6, "Password must be at least 6 characters"),
  }),
});

const loginAdmin = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email"),

    password: z.string({ required_error: "Password is required" }),
  }),
});

export const adminSchema = {
  createAdmin,
  loginAdmin,
};

export type IAdmin = z.infer<typeof createAdmin>["body"];
