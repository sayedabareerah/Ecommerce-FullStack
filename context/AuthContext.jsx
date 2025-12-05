"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { loginAdmin } from "../lib/api/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // <--- important

  // Initial load from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("authUser");
      const storedToken = localStorage.getItem("authToken");

      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      }
    }
    setLoading(false); // <--- mark done
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await loginAdmin(email, password);
      setUser(data.user);
      setToken(data.token);
      if (typeof window !== "undefined") {
        localStorage.setItem("authUser", JSON.stringify(data.user));
        localStorage.setItem("authToken", data.token);
      }
      return { success: true };
    } catch (err) {
      console.error(err);
      return {
        success: false,
        message: err?.response?.data?.message || "Login failed",
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("authUser");
      localStorage.removeItem("authToken");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading, // <--- expose loading
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
