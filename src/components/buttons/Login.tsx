import { useNavigate } from "react-router-dom";
import Button from "./Button.tsx";

const Login = () => {
  const navigate = useNavigate();

  return (
    <Button
      text="Login"
      className="login"
      onClick={() => {
        navigate("/login");
      }}
    />
  );
};

export default Login;
