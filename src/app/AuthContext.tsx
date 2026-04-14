import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  user_id: number;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, phone: string, address: string) => Promise<boolean>;
  logout: () => void;
  error: string;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState("");

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        setUser({ user_id: data.user_id, name: data.name, email: data.email, role: data.role });
        setToken(data.token);
        setError("");
        return true;
      } else {
        setError(data.error);
        return false;
      }
    } catch {
      setError("Cannot connect to server!");
      return false;
    }
  };

  const register = async (name: string, email: string, password: string, phone: string, address: string) => {
    try {
      const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, phone, address })
      });
      const data = await res.json();
      if (res.ok) {
        setError("");
        return true;
      } else {
        setError(data.error);
        return false;
      }
    } catch {
      setError("Cannot connect to server!");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}