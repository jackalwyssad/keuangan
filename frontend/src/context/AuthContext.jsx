import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { authAPI } from "../api/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("spendly_token"));
  const [isLoading, setIsLoading] = useState(true);

  // Fetch profile on mount if token exists
  const refreshUser = useCallback(async () => {
    const storedToken = localStorage.getItem("spendly_token");
    if (!storedToken) {
      setIsLoading(false);
      return;
    }
    try {
      const res = await authAPI.profile();
      setUser(res.data.data);
    } catch {
      // Token invalid/expired — clear it
      localStorage.removeItem("spendly_token");
      setToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password });
    const { user: userData, token: newToken } = res.data.data;
    localStorage.setItem("spendly_token", newToken);
    setToken(newToken);
    setUser(userData);
    return userData;
  };

  const register = async (name, email, password, password_confirmation) => {
    const res = await authAPI.register({ name, email, password, password_confirmation });
    const { user: userData, token: newToken } = res.data.data;
    localStorage.setItem("spendly_token", newToken);
    setToken(newToken);
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // ignore
    } finally {
      localStorage.removeItem("spendly_token");
      setToken(null);
      setUser(null);
    }
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, refreshUser, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
