import React, { useState } from "react";
import { AuthContext } from "../../utils/context.ts";
import { Role } from "../../types/user.ts";
import { getLocalItem } from "../../utils/utils.ts";

const AuthProvider = ({ children }: { children: React.JSX.Element }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState<Role | "">("");
  const [currentUser, setCurrentUser] = useState<{ id: number; name: string }>(
    () =>
      getLocalItem<{
        id: number;
        name: string;
      }>("currentUser", {} as { id: number; name: string }),
  );
  return (
    <AuthContext.Provider
      value={{ role, setRole, token, setToken, currentUser, setCurrentUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
