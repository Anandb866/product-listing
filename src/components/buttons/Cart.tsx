import Button from "./Button.tsx";
import { useNavigate } from "react-router-dom";

const Cart = ({ user }: { user: { id: number; name: string } }) => {
  const navigate = useNavigate();
  const onClick = () => {
    navigate(`/users/${user.id}/carts`);
  };
  return (
    <Button
      text={`${user.name}'s Cart`}
      className="cart-button"
      onClick={onClick}
    />
  );
};

export default Cart;
