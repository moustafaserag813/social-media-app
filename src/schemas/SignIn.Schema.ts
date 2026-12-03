import * as z from "zod";
import { passwordRegix } from "../regix/passwords.regix";

export const signInSchema = z.object({
  email: z.email("Email is required."),

  password: z
    .string()
    .regex(
      passwordRegix,
      "Please enter a valid Password.",
    ),
});
