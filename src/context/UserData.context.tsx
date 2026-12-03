import { useContext, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { authCreatedContext } from "./authCreatedContext";
import { userDataCreatedContext } from "./userDataCreated.context";

export default function UserDataContext({ children }: { children: ReactNode }) {
  const { token } = useContext(authCreatedContext);

  function getUserData() {
    return axios
      .get("https://route-posts.routemisr.com/users/profile-data", {
        headers: { token },
      })
      .then((res) => res.data.data);
  }

  const { data: userData } = useQuery({
    queryKey: ["userdata", token],
    queryFn: getUserData,
    enabled: Boolean(token),
  })

  return (
    <userDataCreatedContext.Provider value={{ userData, getUserData }}>
      {children}
    </userDataCreatedContext.Provider>
  );
}