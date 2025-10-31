import { useFetch } from "../custom-hooks/useFetch.ts";
import {
  addRatingAndCategory,
  getLocalItem,
  getLocalProductsInCart,
  getUserCart,
} from "../utils/utils.ts";
import "../css/cart.css";
import { DisplayCartProducts } from "./products/ProductList.tsx";
import { useContext } from "react";
import { CartContext, UserContext } from "../utils/context.ts";
import { fetchAllProducts } from "../api/products.ts";
import { BASE_URL } from "../global.ts";
import { ProductToDisplay } from "../types/cart.ts";

const UsersCart = () => {
  const { carts } = useContext(CartContext);
  const { user } = useContext(UserContext);
  const userCart = getUserCart(carts ?? [], user.id);
  const { data } = useFetch(fetchAllProducts, BASE_URL + "/products?limit=0");
  const localProducts = getLocalItem<ProductToDisplay[]>(
    "products",
    [] as ProductToDisplay[],
  );
  const userProducts = (userCart && userCart.products) ?? [];
  const localProductsInCart = getLocalProductsInCart(
    userProducts,
    localProducts,
  );
  const products = (data && data.products) ?? [];
  const result = addRatingAndCategory(userProducts, products);
  const updatedResult = [...result, ...localProductsInCart];

  return (
    <div className="main-container">
      <div className="cart-info">
        <h1>{user.name}'s cart</h1>
        <h3>No. of Items : {updatedResult.length}</h3>
      </div>
      <div className="cart-products">
        {!data && <div className="loading">loading...</div>}
        {data && updatedResult.length === 0 ? (
          <div className="no-result">No results Found</div>
        ) : (
          <DisplayCartProducts products={updatedResult} />
        )}
      </div>
    </div>
  );
};

export default UsersCart;
