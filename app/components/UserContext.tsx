import React, { createContext, ReactNode, useContext, useState } from "react";

type User = {
  _id?: string;
  name?: string;
  email?: string;
  avatarUrl?: string;
};

type UserContextType = {
  user: User | null;
  setUser: (user: User) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context)
    throw new Error("useUser must be used within a UserProvider");
  return context;
};

// ✅ Expo Router يحتاج default export، فبنصدر الـ Provider كـ React component
export default function UserContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  return <UserProvider>{children}</UserProvider>;
}
