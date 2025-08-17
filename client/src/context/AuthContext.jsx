import React, { createContext, useContext, useState } from "react";
import { registerUser, loginUser } from "../utils/api.js";

const AuthContext = createContext();

// ✅ Provider
export const AuthProvider = ({ children }) => {
  // Load from localStorage (if already logged in)
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("auth");
    return raw ? JSON.parse(raw).user : null;
  });
  const [token, setToken] = useState(() => {
    const raw = localStorage.getItem("auth");
    return raw ? JSON.parse(raw).token : null;
  });

  // Save to localStorage
  const saveAuth = (data) => {
    localStorage.setItem("auth", JSON.stringify(data));
    setUser(data.user);
    setToken(data.token);
  };

  // Register new user
  const register = async (values) => {
    const res = await registerUser(values);
    saveAuth(res.data);
  };

  // Login user
  const login = async (values) => {
    const res = await loginUser(values);
    saveAuth(res.data);
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem("auth");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Hook for easy access
export const useAuth = () => useContext(AuthContext);
