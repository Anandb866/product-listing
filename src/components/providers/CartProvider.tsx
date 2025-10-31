import { ReactNode, useContext, useEffect, useState } from "react";
import { Cart as CartType } from "../../types/cart.ts";
import { getLocalCart } from "../../utils/utils.ts";
import { CartContext, UserContext } from "../../utils/context.ts";
import { fetchUserCart } from "../../api/cart.ts";
import { BASE_URL } from "../../global.ts";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [carts, setCarts] = useState<CartType[]>(() => getLocalCart());
  const { user } = useContext(UserContext);

  useEffect(() => {
    (async function () {
      if (Object.keys(user).length) {
        const newCart = await fetchUserCart(
          BASE_URL + `/carts/user/${user.id}`,
        );
        if (!newCart) {
          localStorage.setItem("cartUpdateMethod", "POST");
        } else {
          setCarts((carts) => {
            const found = carts.reduce((acc, curr) => {
              return acc || curr.userId === user.id;
            }, false);
            return found ? carts : [...carts, newCart];
          });
          localStorage.setItem("cartUpdateMethod", "PUT");
        }
      }
    })();
  }, [user]);

  useEffect(() => {
    localStorage.setItem("carts", JSON.stringify(carts));
  }, [carts]);

  return (
    <CartContext.Provider value={{ carts, setCarts }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
