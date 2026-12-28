import React, { createContext, useState, useEffect } from "react";
import { authService } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const token = localStorage.getItem("scatch_token");
      const saved = localStorage.getItem("scatch_user");
      if (!token || !saved) return null;
      return JSON.parse(saved);
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem("scatch_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("scatch_user");
      localStorage.removeItem("scatch_token");
    }
  }, [user]);

  // Verify saved session with backend when app loads
  useEffect(() => {
    const token = localStorage.getItem("scatch_token");
    if (!token) return;

    let active = true;
    authService
      .getMe()
      .then((verifiedUser) => {
        if (active && verifiedUser) {
          setUser(verifiedUser);
        }
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem("scatch_token");
          localStorage.removeItem("scatch_user");
          setUser(null);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { token, user: userObj } = await authService.login(email, password);
      localStorage.setItem("scatch_token", token);
      setUser(userObj);
      return { success: true, user: userObj };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const { token, user: userObj } = await authService.register(name, email, password);
      localStorage.setItem("scatch_token", token);
      setUser(userObj);
      return { success: true, user: userObj };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("scatch_token");
    localStorage.removeItem("scatch_user");
    setUser(null);
  };

  const isAdmin = Boolean(user && user.role === "admin");

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        register,
        logout,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
