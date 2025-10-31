import { User } from "../types/user.ts";

export const fetchUsers = async (url: string): Promise<User[]> => {
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.users;
  } catch (err) {
    console.log(err);
    throw Error((err as Error).message);
  }
};
