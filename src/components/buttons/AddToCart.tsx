import Button from "./Button.tsx";
import { useContext } from "react";
import { AuthContext, CartContext, UserContext } from "../../utils/context.ts";
import { updateCart } from "../../api/cart.ts";
import { getUserCart } from "../../utils/utils.ts";
import { Cart, ProductToDisplay } from "../../types/cart.ts";
import { useNavigate } from "react-router-dom";
import { isAuthenticatedAndAuthorized } from "../../api/auth.ts";

const AddToCart = ({
  localProduct,
  product,
}: {
  localProduct?: ProductToDisplay;
  product: { id: number; quantity: number };
}) => {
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
    const userCart = carts ? getUserCart(carts, user.id) : ({} as Cart);
    const products =
      userCart && userCart.products
        ? [...userCart.products, product]
        : [product];
    if (!localProduct) {
      const newCart = await updateCart(products, userCart?.id, user.id);
      if (newCart && typeof newCart !== "number") {
        if (carts && carts.length) {
          const found = carts.reduce((acc, curr) => {
            return acc || curr.userId === newCart.userId;
          }, false);
          let newCarts;
          if (found) {
            newCarts = carts.map((cart) => {
              if (cart.userId === newCart.userId) {
                const ids = newCart.products.map((product) => product.id);
                const products = cart.products.filter((product) => {
                  return !ids.includes(product.id);
                });
                return {
                  ...newCart,
                  products: [...newCart.products, ...products],
                };
              } else {
                return cart;
              }
            });
          } else {
            newCarts = [...carts, newCart];
          }
          setCarts(newCarts);
        } else {
          setCarts([newCart]);
        }
      }
    } else {
      const addedLocalProducts =
        userCart && userCart.products
          ? [...userCart.products, { ...localProduct, added: true }]
          : [{ ...localProduct, added: true }];
      if (userCart) {
        const updatedCarts =
          carts?.map((cart) => {
            if (cart.userId === userCart.userId) {
              return { ...cart, products: addedLocalProducts };
            } else {
              return cart;
            }
          }) ?? [];
        setCarts(updatedCarts as Cart[]);
      } else {
        const updatedCarts = carts
          ? [
              ...carts,
              { userId: user.id, products: addedLocalProducts } as Cart,
            ]
          : [{ userId: user.id, products: addedLocalProducts } as Cart];
        setCarts(updatedCarts);
      }
    }
  };

  return <Button text="Add to cart" className="add-button" onClick={onClick} />;
};

export default AddToCart;
