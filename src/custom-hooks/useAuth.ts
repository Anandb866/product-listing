import { useContext, useEffect, useState } from "react";
import { Role, User } from "../types/user.ts";
import { apiClient } from "../api/apiClient.ts";
import { BASE_URL } from "../global.ts";
import { AuthContext } from "../utils/context.ts";

export const useAuth = (
  token: string,
  roles?: Role[],
  setRole?: (role: Role) => void,
) => {
  const { setCurrentUser } = useContext(AuthContext);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const authRes = await apiClient<User>(BASE_URL + "/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (typeof authRes === "number" && authRes === 401) {
        setAuthenticated(false);
        setAuthorized(false);
        localStorage.setItem("currentUser", "");
        setCurrentUser({} as { id: number; name: string });
        setLoading(false);
      }
      if (authRes && typeof authRes !== "number") {
        setAuthenticated(true);
      }
      if ((roles || setRole) && authRes && typeof authRes !== "number") {
        if (roles) {
          const isAuthorized = roles.includes(authRes.role);
          setAuthorized(isAuthorized);
        }
        if (setRole) {
          setRole(authRes.role);
        }
      }
      setLoading(false);
    })();
  }, [setCurrentUser, token, roles, setRole]);

  return { loading, authenticated, authorized };
};
