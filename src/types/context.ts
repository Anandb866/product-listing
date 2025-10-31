import { Cart } from "./cart.ts";
import { Role } from "./user.ts";

export type UserContextType = {
  user: { id: number; name: string };
  setUser: (user: { id: number; name: string }) => void;
};

export type CartContextType = {
  carts: Cart[] | null;
  setCarts: (cart: Cart[]) => void;
};

export type AuthContextType = {
  role: Role | "";
  setRole: (role: Role | "") => void;
  token: string | null;
  setToken: (token: string) => void;
  currentUser: { id: number; name: string };
  setCurrentUser: (currentUser: { id: number; name: string }) => void;
};
