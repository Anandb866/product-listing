import { useNavigate } from "react-router-dom";
import React, { useContext, useEffect, useState } from "react";
import { AuthContext, UserContext } from "../../utils/context.ts";
import { Role } from "../../types/user.ts";
import Button from "../buttons/Button.tsx";
import { useAuth } from "../../custom-hooks/useAuth.ts";
import "../../css/protectedRoutes.css";
import CartProvider from "../providers/CartProvider.tsx";

const ProtectedRoutes = ({
  children,
  roles,
}: {
  children: React.JSX.Element;
  roles: Role[];
}) => {
  const { token, role, setToken, setRole } = useContext(AuthContext);
  const [cartAccess, setCartAccess] = useState(false);
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();
  useEffect(() => {
    if (!token) {
      return;
    }
  }, [token]);
  const { loading, authenticated, authorized } = useAuth(
    token ?? "",
    roles,
    setRole,
  );
  useEffect(() => {
    if (!loading && !authenticated) {
      navigate("/");
    }
    if (authenticated && role) {
      const access = [Role.User, Role.Admin].includes(role);
      setCartAccess(access);
    }
  }, [navigate, loading, authenticated, role]);
  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  if (authenticated && !authorized) {
    return (
      <div className="access-denied">
        <h1>Access Denied</h1>
        <Button
          text="Home"
          onClick={() => {
            if (role) {
              navigate(`/${role}-panel`);
            } else {
              navigate(`/`);
              setUser({} as { id: number; name: string });
              setToken("");
              localStorage.setItem("token", "");
              localStorage.setItem("currentUser", "");
            }
          }}
          className="back-btn"
        />
      </div>
    );
  }
  return cartAccess && authorized ? (
    <CartProvider>{children}</CartProvider>
  ) : (
    children
  );
};

export default ProtectedRoutes;
