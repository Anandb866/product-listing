import Button from "../buttons/Button.tsx";
import { useNavigate } from "react-router-dom";
import ProductPage from "../products/ProductPage.tsx";
import UserList from "../users/UserList.tsx";
import Cart from "../buttons/Cart.tsx";
import { useContext } from "react";
import { UserContext } from "../../utils/context.ts";

const Admin = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  return (
    <ProductPage>
      <Button
        text={"Add Product"}
        className={""}
        onClick={() => {
          navigate("/add");
        }}
      />
      <UserList />
      <Cart user={user} />
    </ProductPage>
  );
};

export default Admin;
