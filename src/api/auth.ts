import { getRequest } from "./request.ts";
import { Role } from "../types/user.ts";
import { BASE_URL } from "../global.ts";

export const isAuthenticatedAndAuthorized = async (
  token: string,
  roles?: Role[],
  setRole?: (role: Role) => void,
): Promise<boolean> => {
  const response = roles
    ? await getRequest(
        BASE_URL + "/auth/me",
        { Authorization: `Bearer ${token}` },
        "role",
      )
    : await getRequest(BASE_URL + "/auth/me", {
        Authorization: `Bearer ${token}`,
      });
  if (setRole) {
    setRole(response);
  }
  return roles ? roles.includes(response) : response.ok;
};
