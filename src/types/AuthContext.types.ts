import type { ReactNode } from "react";

export  interface AuthContextProps { 
  children : ReactNode ;
}

export interface auyhContext {
  token : string | null ;
  addDataToToken : (tkn : string)=> void; 
  removeToken : ()=> void ;
}