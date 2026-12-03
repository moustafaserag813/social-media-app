import { Input, TextField, Button, Label, Spinner, toast  } from "@heroui/react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

import { zodResolver } from "@hookform/resolvers/zod"
import { signInSchema } from "../../schemas/SignIn.Schema";
import { useContext, useState } from "react";
import axios, { isAxiosError } from "axios";
import type SigInDataTypes from "../../types/SignIn.types";
import { authCreatedContext } from "../../context/authCreatedContext";













export default function SignIn() {

  const [ loading , setLoading]= useState(false)
  const { handleSubmit, register, formState  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver : zodResolver(signInSchema)
  });

const navigate = useNavigate() 

const { addDataToToken}= useContext(authCreatedContext)
  
   async function myHandleSumbit(values: SigInDataTypes) {
      console.log(values);
  
  try {
    setLoading(true)
    const {data} = await axios.post('https://route-posts.routemisr.com/users/signin' , values)
  
    console.log(data)
    toast.success(data.message)
    setLoading(false)
addDataToToken(data.data.token)
    navigate('/')
  } catch (error) {
  
  
    if(  isAxiosError(error)){
  toast.danger(error.response?.data.message)
    console.log(error.response?.data.message)
    }
  }finally{
    setLoading(false)
  }
  
    }
  return (
    <div className="relative  mx-auto min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#eef3ff] via-[#f7f5ff] to-[#e9e4ff] flex items-center justify-center p-4">
      {/* Top-Left Warm Glow (Ellipse 2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[229px] -top-[163px] h-[582px] w-[582px] rounded-full bg-[#ebc894] opacity-80 blur-[150px]"
      />

      {/* Bottom-Right Soft Purple Glow (Ellipse 1) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[180px] -right-[180px] h-[520px] w-[520px] rounded-full bg-[#b7a8ff] opacity-60 blur-[150px]"
      />

      {/* حط الفورم بتاعك هنا */}
      <div className="relative z-10 w-full max-w-md mx-auto bg-[#fffdff] p-4 rounded-2xl">
        <form
          className="flex w-96 flex-col gap-4 order-2 rounded-2xl "
          onSubmit={handleSubmit(myHandleSumbit)}
        >
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-2.5">Sign In</h1>
            <div className="flex gap-2 justify-center">
              <h3 className="text-gray-500 ">Don’t have an account? </h3>
              <Link className="text-sky-800" to="/signup">
                Sign Up
              </Link>
            </div>
          </div>

          <TextField name="email" type="email">
            <Label>Email</Label>
            <Input
              {...register("email")}
            />
            {formState.errors.email && (
              <p className="border-2 border-red-200 rounded-2xl p-2 mt-1 text-xs font-semibold text-rose-600">
                {formState.errors.email?.message}
              </p>
            )}
          </TextField>

          <TextField name="password" type="password">
            <Label>Password</Label>
            <Input
              {...register("password")}
            />
            {formState.errors.password && (
              <p className="border-2 border-red-200 rounded-2xl p-2 mt-1 text-xs font-semibold text-rose-600">
                {formState.errors.password?.message}
              </p>
            )}
          </TextField>


          <Button className="w-75 mx-auto rounded-[1rem]" type="submit" isDisabled={loading}>
         {loading ?   <Spinner color="current"  /> : 'Log In'}
          </Button>
        </form>
      </div>
    </div>
  );
}
