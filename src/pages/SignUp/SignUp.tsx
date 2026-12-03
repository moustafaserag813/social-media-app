import {
  Input,
  TextField,
  Button,
  Label,
  toast,
  Spinner,
  
} from "@heroui/react";
import { useForm } from "react-hook-form";
import type SigUpDataTypes from "../../types/SignUpType";
import { Link, useNavigate } from "react-router-dom";



import { zodResolver } from "@hookform/resolvers/zod"
import { signUpSchema } from "../../schemas/SignUp.schemas";

import axios, { isAxiosError } from "axios";
import {  useState } from "react";

export default function SignUp() {

const [ loading , setLoading]= useState(false)
const navigate = useNavigate()


  const { handleSubmit, register, formState } = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: '',
      gender: "male",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(signUpSchema)
  });

 async function myHandleSumbit (values: SigUpDataTypes) {
    console.log(values);

try {
  setLoading(true)
  const {data} = await axios.post('https://route-posts.routemisr.com/users/signup' , values)

  console.log(data)
  toast.success(data.message)
  setLoading(false)

  navigate('/signin')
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
      <div className="relative z-10 w-full max-w-md mx-auto bg-[#fffdff] p-5 rounded-2xl">
        <form
          className="flex w-96 flex-col gap-4 order-2 rounded-2xl "
          onSubmit={handleSubmit(myHandleSumbit)}
        >
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-2.5">Sign Up</h1>
            <p className="text-gray-500 ">Create an account to continue! </p>
          </div>
          <TextField name="name" type="text">
            <Label>Name</Label>
            <Input
              {...register("name")}
            />
            {formState.errors.name && (
              <p className="border-2 border-red-200 rounded-2xl p-2 mt-1 text-xs font-semibold text-rose-600">
                {formState.errors.name?.message}
              </p>
            )}
          </TextField>
          <TextField name="username" type="text">
            <Label>User Name</Label>
            <Input
              {...register("username")}
            />
            {formState.errors.username && (
              <p className="border-2 border-red-200 rounded-2xl p-2 mt-1 text-xs font-semibold text-rose-600">
                {formState.errors.username?.message}
              </p>
            )}
          </TextField>
          <TextField name="email" type="email">
            <Label>Email</Label>
            <Input
              {...register("email",)}
            />
            {formState.errors.email && (
              <p className="border-2 border-red-200 rounded-2xl p-2 mt-1 text-xs font-semibold text-rose-600">
                {formState.errors.email?.message}
              </p>
            )}
          </TextField>

          <TextField name="dateOfBirth" type="date">
            <Label>Date Of Birth</Label>
            <Input
              {...register("dateOfBirth")}
            />
            {formState.errors.dateOfBirth && (
              <p className="border-2 border-red-200 rounded-2xl p-2 mt-1 text-xs font-semibold text-rose-600">
                {formState.errors.dateOfBirth?.message}
              </p>
            )}
          </TextField>
<div className="space-y-1.5">
    <Label>Gender</Label>
  <div className="flex flex-row justify-around pt-1">
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        type="radio"
        value="male"
        className="peer sr-only"
        {...register("gender")}
      />
      <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full border border-zinc-400 peer-checked:border-[#0084ff] after:content-[''] after:h-1.5 after:w-1.5 after:rounded-full after:bg-[#0084ff] after:scale-0 peer-checked:after:scale-100 after:transition-transform" />
      <span className="text-xs font-medium text-zinc-700">Male</span>
    </label>

    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        type="radio"
        value="female"
        className="peer sr-only"
        {...register("gender")}
      />
      <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full border border-zinc-400 peer-checked:border-[#0084ff] after:content-[''] after:h-1.5 after:w-1.5 after:rounded-full after:bg-[#0084ff] after:scale-0 peer-checked:after:scale-100 after:transition-transform" />
      <span className="text-xs font-medium text-zinc-700">Female</span>
    </label>
  </div>
</div>

{formState.errors.gender && (
  <p className="border-2 border-red-200 rounded-2xl p-2 mt-1 text-xs font-semibold text-rose-600">
    {formState.errors.gender?.message}
  </p>
)}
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
          <TextField name="rePassword" type="password">
            <Label>Confirm Password</Label>
            <Input
              {...register("rePassword")}
            />
            {formState.errors.rePassword && (
              <p className="border-2 border-red-200 rounded-2xl p-2 mt-1 text-xs font-semibold text-rose-600">
                {formState.errors.rePassword?.message}
              </p>
            )}
          </TextField>

          <Button className="w-75 mx-auto rounded-[1rem]" type="submit"  isDisabled={loading}>
        {loading ?   <Spinner color="current"  />: 'Submit'}
          </Button>

          <div className="flex justify-center gap-2">
            <h3>Already have an account?</h3>
            <Link className="text-sky-800 font-medium" 
             to='/signin'>Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
