import ProductPage from "../products/ProductPage.tsx";
import Cart from "../buttons/Cart.tsx";
import { useContext } from "react";
import { AuthContext } from "../../utils/context.ts";

const User = () => {
  const { currentUser } = useContext(AuthContext);

  return (
    <ProductPage>
      <Cart user={currentUser} />
    </ProductPage>
  );
};

export default User;
