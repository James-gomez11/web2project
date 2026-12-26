import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest, saveToken, clearToken } from "../services/api";

const AuthContext = createContext(null);
const STORAGE_KEY = "carepoint_demo_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; }
    catch { return null; }
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  async function login(email, password) {
    if (!email || !password) throw new Error("Enter your email and password.");
    const data = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    const nextUser = { ...data.user, id: data.user._id };
    saveToken(data.token);
    setUser(nextUser);
    return nextUser;
  }

  async function register(name, email, password) {
    if (!name || !email || !password) throw new Error("Please complete all fields.");
    const data = await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password })
    });
    const nextUser = { ...data.user, id: data.user._id };
    saveToken(data.token);
    setUser(nextUser);
    return nextUser;
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
