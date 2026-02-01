"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { apiPost } from "@/lib/api";
import type { AuthUser } from "@/types/user";

type LoginBody = { email: string; password: string };
type RegisterBody = { name: string; email: string; password: string };

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  login: (body: LoginBody) => Promise<void>;
  register: (body: RegisterBody) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "techmart_auth_v1";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // persist user
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, [user]);

  const token = user?.token ?? null;

  const LOGIN_PATH = "/api/auth/login";
  const REGISTER_PATH = "/api/auth/register";

  const login = async (body: LoginBody) => {
    setIsLoading(true);
    try {
      const data = await apiPost<AuthUser>(LOGIN_PATH, body);
      setUser(data);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (body: RegisterBody) => {
    setIsLoading(true);
    try {
      const data = await apiPost<AuthUser>(REGISTER_PATH, body);
      setUser(data);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => setUser(null);

  const value = useMemo<AuthContextValue>(
    () => ({ user, token, login, register, logout, isLoading }),
    [user, token, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
