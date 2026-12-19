import { createContext, useContext, useEffect, useState } from "react";
import api from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("powersoko_token");
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get("/users/me/")
      .then((res) => setUser(res.data))
      .catch(() => localStorage.removeItem("powersoko_token"))
      .finally(() => setLoading(false));
  }, []);

  async function login(username, password) {
    const res = await api.post("/auth/login/", { username, password });
    localStorage.setItem("powersoko_token", res.data.token);
    setUser(res.data.user);
  }

  async function register(payload) {
    const res = await api.post("/auth/register/", payload);
    localStorage.setItem("powersoko_token", res.data.token);
    setUser(res.data.user);
  }

  function logout() {
    localStorage.removeItem("powersoko_token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
