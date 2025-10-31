import { ChangeEvent, useContext } from "react";
import { UserContext } from "../../utils/context.ts";
import { useFetch } from "../../custom-hooks/useFetch.ts";
import { fetchUsers } from "../../api/users.ts";
import DisplayError from "../DisplayError.tsx";
import DynamicDropdown from "../DynamicDropdown.tsx";
import { BASE_URL } from "../../global.ts";

const UserList = () => {
  const { user, setUser } = useContext(UserContext);
  const { data, isLoading, error } = useFetch(fetchUsers, BASE_URL + "/users");

  const options =
    data &&
    data.map((user) => ({
      value: user.id.toString(),
      name: user.firstName + " " + user.lastName,
    }));

  const onChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const name = e.target.options[e.target.selectedIndex].text;
    setUser({ id: Number(e.target.value), name: name });
  };
  return (
    <>
      {error && <DisplayError error={error}></DisplayError>}
      {isLoading && <select defaultValue="loading..." />}
      {options && (
        <DynamicDropdown list={options} value={user.id} onChange={onChange} />
      )}
    </>
  );
};

export default UserList;
