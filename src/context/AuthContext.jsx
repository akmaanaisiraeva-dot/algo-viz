// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { findUser, createUser, validateRegistration, MOCK_USERS } from "../data/users";

const AuthContext = createContext(null);

const LS_KEY = "algoviz_auth";
const LS_USERS_KEY = "algoviz_users";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load persisted session
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch (_) {}
    setLoading(false);
  }, []);

  // Get all users (mock + registered in LS)
  const getAllUsers = () => {
    try {
      const extra = JSON.parse(localStorage.getItem(LS_USERS_KEY) || "[]");
      return [...MOCK_USERS, ...extra];
    } catch {
      return [...MOCK_USERS];
    }
  };

  const login = (identifier, password) => {
    // Check mock users first
    let found = findUser(identifier, password);
    if (!found) {
      // Check LS-registered users
      try {
        const extra = JSON.parse(localStorage.getItem(LS_USERS_KEY) || "[]");
        found = extra.find(
          (u) =>
            (u.email === identifier || u.username === identifier) &&
            u.password === password
        ) || null;
      } catch (_) {}
    }
    if (found) {
      const safe = { ...found };
      delete safe.password;
      setUser(safe);
      localStorage.setItem(LS_KEY, JSON.stringify(safe));
      return { success: true };
    }
    return { success: false, error: "Email же сырсөз туура эмес" };
  };

  const register = (formData) => {
    const { valid, errors } = validateRegistration(formData);
    if (!valid) return { success: false, errors };

    const newUser = createUser(formData);
    // Save to LS
    try {
      const extra = JSON.parse(localStorage.getItem(LS_USERS_KEY) || "[]");
      extra.push(newUser);
      localStorage.setItem(LS_USERS_KEY, JSON.stringify(extra));
    } catch (_) {}

    const safe = { ...newUser };
    delete safe.password;
    setUser(safe);
    localStorage.setItem(LS_KEY, JSON.stringify(safe));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(LS_KEY);
  };

  const updateStats = (delta) => {
    if (!user) return;
    const updated = {
      ...user,
      stats: {
        solved: (user.stats?.solved || 0) + (delta.solved || 0),
        sessions: (user.stats?.sessions || 0) + (delta.sessions || 0),
      },
    };
    setUser(updated);
    localStorage.setItem(LS_KEY, JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, updateStats }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
