import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("cyber_protect_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("cyber_protect_user");
      }
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    if (!email || !password) return false;
    const accounts = JSON.parse(
      localStorage.getItem("cyber_protect_accounts") || "[]",
    );
    const account = accounts.find(
      (a: { email: string; password: string }) =>
        a.email.toLowerCase().trim() === email.toLowerCase().trim() &&
        a.password === password,
    );
    if (account) {
      const u = { name: account.name, email: account.email };
      setUser(u);
      localStorage.setItem("cyber_protect_user", JSON.stringify(u));
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, password: string): boolean => {
    if (!name || !email || !password) return false;
    const accounts = JSON.parse(
      localStorage.getItem("cyber_protect_accounts") || "[]",
    );
    if (
      accounts.find(
        (a: { email: string }) =>
          a.email.toLowerCase().trim() === email.toLowerCase().trim(),
      )
    )
      return false;
    accounts.push({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
    });
    localStorage.setItem("cyber_protect_accounts", JSON.stringify(accounts));
    // Do NOT auto-login — user will log in manually after signup
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("cyber_protect_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
