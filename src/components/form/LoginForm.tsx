import Form from "./Form.tsx";
import FormStore from "../../mobx/FormStore.ts";
import { StringField } from "../InputFields/StringField.tsx";
import { getRequest, postRequest } from "../../api/request.ts";
import { useContext, useEffect } from "react";
import { AuthContext, UserContext } from "../../utils/context.ts";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../../global.ts";
import { User } from "../../types/user.ts";
import { apiClient } from "../../api/apiClient.ts";

const loginFields = {
  username: "",
  password: "",
};

interface loginDataType {
  username: string;
  password: string;
}

const loginFormStore = new FormStore(loginFields);
const LoginForm = () => {
  const { token, setToken, setCurrentUser, setRole } = useContext(AuthContext);
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const res = await apiClient<User>(BASE_URL + "/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res && typeof res !== "number") {
        const role = res.role;
        navigate(`/${role}-panel`);
      }
    })();
  }, [navigate, token]);

  const onSubmit = async (data: loginDataType) => {
    const loginResponse = await postRequest(
      { ...data, expiresInMins: 120 },
      BASE_URL + "/auth/login",
      { "Content-Type": "application/json" },
    );
    const userRole = await getRequest(
      BASE_URL + "/auth/me",
      { Authorization: `Bearer ${loginResponse.accessToken}` },
      "role",
    );
    setRole(userRole);
    localStorage.setItem("token", loginResponse.accessToken);
    setToken(loginResponse.accessToken);
    setCurrentUser({
      id: loginResponse.id,
      name: loginResponse.firstName + " " + loginResponse.lastName,
    });
    setUser({
      id: loginResponse.id,
      name: loginResponse.firstName + " " + loginResponse.lastName,
    });
    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        id: loginResponse.id,
        name: loginResponse.firstName + " " + loginResponse.lastName,
      }),
    );
    navigate(`/${userRole}-panel`);
  };

  return (
    <Form formStore={loginFormStore} title="Login" onSubmit={onSubmit}>
      <StringField label={"Username"} name={"username"} required={true} />
      <StringField label={"Password"} name={"password"} required={true} />
    </Form>
  );
};

export default LoginForm;
