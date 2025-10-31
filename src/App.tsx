import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ErrorPage from "./components/ErrorPage.tsx";
import UsersCart from "./components/UsersCart.tsx";
import ProductForm from "./components/products/ProductForm.tsx";
import ProductTable from "./components/products/ProductTable.tsx";
import { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import LoginForm from "./components/form/LoginForm.tsx";
import ProtectedRoutes from "./components/utils/ProtectedRoutes.tsx";
import AuthProvider from "./components/providers/AuthProvider.tsx";
import Admin from "./components/dashboards/Admin.tsx";
import Moderator from "./components/dashboards/Moderator.tsx";
import { Role } from "./types/user.ts";
import UserProvider from "./components/providers/UserProvider.tsx";
import Home from "./components/Home.tsx";
import User from "./components/dashboards/User.tsx";

function App() {
  return (
    <SkeletonTheme baseColor="#c5c6d0" highlightColor="white">
      <UserProvider>
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path="/login" element={<LoginForm />} />
              <Route
                path="/admin-panel"
                element={
                  <ProtectedRoutes roles={[Role.Admin]}>
                    <Admin />
                  </ProtectedRoutes>
                }
              />
              <Route
                path="/moderator-panel"
                element={
                  <ProtectedRoutes roles={[Role.Moderator]}>
                    <Moderator />
                  </ProtectedRoutes>
                }
              />
              <Route
                path="/user-panel"
                element={
                  <ProtectedRoutes roles={[Role.User]}>
                    <User />
                  </ProtectedRoutes>
                }
              />
              <Route
                path="users/:id/carts"
                element={
                  <ProtectedRoutes roles={[Role.User, Role.Admin]}>
                    <UsersCart />
                  </ProtectedRoutes>
                }
              />
              <Route
                path="/add"
                element={
                  <ProtectedRoutes roles={[Role.Admin, Role.Moderator]}>
                    <ProductForm />
                  </ProtectedRoutes>
                }
              />
              <Route path="/table" element={<ProductTable />} />
              <Route path="*" element={<ErrorPage />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </UserProvider>
    </SkeletonTheme>
  );
}

export default App;
