import React, { useState } from "react";
import { UserContext } from "../../utils/context";
import { getLocalItem } from "../../utils/utils.ts";

const UserProvider = ({ children }: { children: React.JSX.Element }) => {
  const [user, setUser] = useState<{ id: number; name: string }>(() =>
    getLocalItem<{
      id: number;
      name: string;
    }>("currentUser", {} as { id: number; name: string }),
  );
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
