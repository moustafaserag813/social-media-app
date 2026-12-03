import { createContext } from "react";
import type { auyhContext } from "../types/AuthContext.types";

export const authCreatedContext = createContext<auyhContext>({
  token: null,
  addDataToToken() {},
  removeToken() {},
});

