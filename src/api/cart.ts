import { Cart } from "../types/cart.ts";
import { apiClient } from "./apiClient.ts";
import { BASE_URL } from "../global.ts";

export const fetchUserCart = async (url: string): Promise<Cart | undefined> => {
  const cartRes = await apiClient<{ carts: Cart[] }>(url);
  return typeof cartRes === "number" ? undefined : cartRes && cartRes.carts[0];
};

export const updateCart = async (
  products: { id: number; quantity: number }[],
  cartId?: number,
  userId?: number,
) => {
  const method = localStorage.getItem("cartUpdateMethod") as "PUT" | "POST";
  const url =
    method === "PUT" && cartId
      ? BASE_URL + `/carts/${cartId}`
      : BASE_URL + "/carts/add";
  const body =
    method === "POST"
      ? { products: products, userId: userId }
      : { products: products };
  const updateRes = await apiClient<Cart>(url, { method: method, body: body });
  return updateRes;
};
