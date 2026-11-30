import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api } from "./api.js";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);

  const refresh = useCallback(async () => {
    if (!token) return setUser(null);
    try {
      setUser(await api("/auth/me", { token }));
    } catch {
      logout();
    }
  }, [token]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = (data) => {
    localStorage.setItem("token", data.token);
    setToken(data.token);
  };

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}
