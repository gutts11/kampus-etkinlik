import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import axios from "axios";
import type { User } from "../types/campus-event";
import { TOKEN_KEY } from "../api/client";
import * as authService from "../api/auth-service";
import type { LoginPayload } from "../api/auth-service";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return;
    }

    authService
      .getCurrentUser()
      .then((currentUser) => {
        setUser(currentUser);
      })
      .catch((err) => {
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
        } else {
          localStorage.removeItem(TOKEN_KEY);
        }
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  async function login(payload: LoginPayload): Promise<void> {
    const { token, user: loggedInUser } = await authService.login(payload);
    localStorage.setItem(TOKEN_KEY, token);
    setUser(loggedInUser);
  }

  function logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (ctx === null) {
    throw new Error("useAuth, AuthProvider içinde kullanılmalı.");
  }
  return ctx;
}
