import {  useState } from "react";
import type { AuthContextProps,  } from "../types/AuthContext.types";
import { authCreatedContext } from "./authCreatedContext";


export default function AuthContext(props: AuthContextProps) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  function addDataToToken(tkn: string) {
    setToken(tkn);
    localStorage.setItem("token", tkn);
  }
  function removeToken() {
    setToken(null);
    localStorage.removeItem("token");
  }

  return (
    <authCreatedContext.Provider value={{ token, addDataToToken, removeToken }}>
      {props.children}
    </authCreatedContext.Provider>
  );
}
