import { createContext } from "react";
import {
  AuthContextType,
  CartContextType,
  UserContextType,
} from "../types/context.ts";
import { getLocalCart } from "./utils.ts";
import FormStore from "../mobx/FormStore.ts";

export const UserContext = createContext<UserContextType>({
  user: {} as { id: number; name: string },
  setUser: (_) => {},
});

export const CartContext = createContext<CartContextType>({
  carts: getLocalCart(),
  setCarts: () => {},
});

export const FormStoreContext = createContext<FormStore<any> | null>(null);

export const AuthContext = createContext<AuthContextType>({
  role: "",
  setRole: (_) => {},
  token: "",
  setToken: (_) => {},
  currentUser: {} as { id: number; name: string },
  setCurrentUser: (_) => {},
});
