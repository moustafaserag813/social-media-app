import * as z from "zod"
import { passwordRegix } from "../regix/passwords.regix";



export  const signUpSchema = z.object({
  name : z.string().min(2 , 'Name must be at least 2 characters.'),
  username : z.string().optional(),
  email : z.email('Email is required.'),
  gender: z.enum(['male' , 'female']),
  password : z.string().regex(passwordRegix ,'Please enter a valid Password.'),
  
rePassword: z.string().regex(passwordRegix ,'Please enter a valid Confirm Password.'),
dateOfBirth : z.coerce.date('Date of birth is required.')
  

}).refine((value) => value.password === value.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"],
});

