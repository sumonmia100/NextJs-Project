"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { AuthContextType, User, LoginCredentials } from "@/types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock credentials for Tree Paradise
const MOCK_CREDENTIALS = {
  email: "admin@treeparadise.com",
  password: "treeparadise123",
};

const MOCK_USER: User = {
  id: "1",
  email: "admin@treeparadise.com",
  name: "Tree Paradise Admin",
  role: "admin" as const,
  createdAt: new Date(),
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    checkExistingSession();
  }, []);

  const checkExistingSession = () => {
    try {
      const savedUser = localStorage.getItem("treeparadise_user");
      const sessionExpiry = localStorage.getItem("treeparadise_session_expiry");
      
      if (savedUser && sessionExpiry) {
        const expiryDate = new Date(sessionExpiry);
        if (expiryDate > new Date()) {
          setUser(JSON.parse(savedUser));
        } else {
          // Session expired, clear storage
          localStorage.removeItem("treeparadise_user");
          localStorage.removeItem("treeparadise_session_expiry");
        }
      }
    } catch (error) {
      console.error("Error checking existing session:", error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    setLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Check credentials
      if (
        credentials.email === MOCK_CREDENTIALS.email &&
        credentials.password === MOCK_CREDENTIALS.password
      ) {
        // Set session expiry to 24 hours from now
        const expiryDate = new Date();
        expiryDate.setHours(expiryDate.getHours() + 24);
        
        // Save to localStorage (in production, use secure httpOnly cookies)
        localStorage.setItem("treeparadise_user", JSON.stringify(MOCK_USER));
        localStorage.setItem("treeparadise_session_expiry", expiryDate.toISOString());
        
        setUser(MOCK_USER);
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error("Login error:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("treeparadise_user");
    localStorage.removeItem("treeparadise_session_expiry");
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}