import { createContext, useContext, useEffect, useState } from "react";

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

  function login(email, password) {
    if (!email || !password) throw new Error("Enter your email and password.");
    const role = email.toLowerCase().startsWith("admin") ? "admin" : "user";
    const demoUser = {
      id: role === "admin" ? "admin-1" : "user-1",
      name: role === "admin" ? "Clinic Administrator" : (email.split("@")[0] || "Clinic User"),
      email,
      role
    };
    setUser(demoUser);
    return demoUser;
  }

  function register(name, email, password) {
    if (!name || !email || !password) throw new Error("Please complete all fields.");
    const demoUser = { id: `user-${Date.now()}`, name, email, role: "user" };
    setUser(demoUser);
    return demoUser;
  }

  function logout() { setUser(null); }
  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
