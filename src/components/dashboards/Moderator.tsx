import ProductPage from "../products/ProductPage.tsx";
import Button from "../buttons/Button.tsx";
import { useNavigate } from "react-router-dom";

const Moderator = () => {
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
    </ProductPage>
  );
};

export default Moderator;
