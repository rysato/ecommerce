import { useState } from "react";
import { AuthContext } from "./auth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const email = localStorage.getItem("currentUserEmail");
    return email ? { email } : null;
  });

  const signup = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === email)) return { success: false, error: "Email já existe" };
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUserEmail", email);
    setUser({ email });
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (!users.find(u => u.email === email && u.password === password)) return { success: false, error: "Credenciais inválidas" };
    localStorage.setItem("currentUserEmail", email);
    setUser({ email });
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("currentUserEmail");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, signup, logout }}>{children}</AuthContext.Provider>;
};