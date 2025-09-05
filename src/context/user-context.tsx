"use client";

import { User } from "@/types/user.types";
import React, { createContext, useContext, useState, useEffect } from "react";

interface UserContextType {
  user: User | null;
  setUserContext: (user: User | null) => void;
}

const UserContext = createContext<UserContextType>({
  user: null,
  setUserContext: () => {},
});

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);

  // وقتی صفحه mount شد، اطلاعات user رو از localStorage بخون
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
  }, []);

  const setUserContext = (userData: User | null) => {
    setUser(userData);
    if (typeof window !== "undefined") {
      if (userData) {
        localStorage.setItem("user", JSON.stringify(userData));
      } else {
        localStorage.removeItem("user");
      }
    }
  };

  return (
    <UserContext.Provider value={{ user, setUserContext }}>
      {children}
    </UserContext.Provider>
  );
};

// Hook برای دسترسی آسان به Context
export const useUser = () => useContext(UserContext);
