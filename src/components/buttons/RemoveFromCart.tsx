import Button from "./Button.tsx";
import { useContext } from "react";
import { AuthContext, CartContext, UserContext } from "../../utils/context.ts";
import { updateCart } from "../../api/cart.ts";
import { getUserCart, removeFromCart } from "../../utils/utils.ts";
import { isAuthenticatedAndAuthorized } from "../../api/auth.ts";
import { useNavigate } from "react-router-dom";
import { Cart } from "../../types/cart.ts";

const RemoveFromCart = ({ created, id }: { id: number; created?: boolean }) => {
  const { token } = useContext(AuthContext);
  const { carts, setCarts } = useContext(CartContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const onClick = async () => {
    if (!token) {
      navigate("/login");
      return;
    }
    const authenticated = await isAuthenticatedAndAuthorized(token ?? "");
    if (!authenticated) {
      navigate("/login");
      return;
    }

    const cart = carts && getUserCart(carts, user.id);
    const products = (cart && removeFromCart(id, cart.products)) ?? [];
    if (!created) {
      const newCart = await updateCart(products, cart?.id, user.id);
      if (newCart && typeof newCart !== "number") {
        if (carts && carts.length > 0) {
          const newCarts = carts.map((cart) => {
            if (cart.userId === newCart.userId) {
              const ids = newCart.products.map((product) => product.id);
              const updatedProducts = products.filter((product) => {
                return !ids.includes(product.id);
              });
              return {
                ...newCart,
                products: [...newCart.products, ...updatedProducts],
              };
            } else {
              return cart;
            }
          });
          setCarts(newCarts);
        } else {
          setCarts([newCart]);
        }
      }
    } else {
      if (cart) {
        const updatedCarts = carts.map((cart) => {
          if (cart.userId === cart.userId) {
            return { ...cart, products: products };
          } else {
            return cart;
          }
        });
        setCarts(updatedCarts as Cart[]);
      }
    }
  };
  return (
    <Button
      text="Remove from cart"
      className="remove-button"
      onClick={onClick}
    />
  );
};

export default RemoveFromCart;
