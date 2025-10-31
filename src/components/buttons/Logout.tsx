import Button from "./Button.tsx";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../utils/context.ts";

const Logout = () => {
  const { setToken, setRole } = useContext(AuthContext);
  const navigate = useNavigate();
  return (
    <Button
      text="Log out"
      className="logout"
      onClick={() => {
        localStorage.setItem("token", "");
        localStorage.setItem("currentUser", "");
        setRole("");
        setToken("");
        navigate("/login");
      }}
    />
  );
};

export default Logout;
