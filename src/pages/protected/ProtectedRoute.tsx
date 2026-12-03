import { useContext } from "react"

import { Navigate } from "react-router-dom";
import type { AuthContextProps } from "../../types/AuthContext.types";
import { authCreatedContext } from "../../context/authCreatedContext";


export default function ProtectedRoute(props : AuthContextProps) {

 const {token} = useContext (authCreatedContext)




 if(!token){
     return <Navigate   to={'/signin'}/>

 }
  return (
    <div>
      {props.children}
    </div>
  )
}
