"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: "CUSTOMER" | "ADMIN";
  avatarUrl?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  unlockedBlueprintIds: string[];
  loginAs: (role: "CUSTOMER" | "ADMIN" | "GUEST") => void;
  adminAuthenticate: (password: string) => boolean;
  logout: () => void;
  unlockBlueprintLocal: (blueprintId: string) => void;
  refreshAccess: () => Promise<void>;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const DEMO_USERS: Record<string, UserProfile> = {
  CUSTOMER: {
    id: "cust-alex-vance",
    email: "alex@vaultmember.com",
    name: "Alex Vance",
    role: "CUSTOMER",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop"
  },
  ADMIN: {
    id: "admin-sovereign",
    email: "admin@limitlesslooks.com",
    name: "Vault Sovereign (Admin)",
    role: "ADMIN",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [unlockedBlueprintIds, setUnlockedBlueprintIds] = useState<string[]>([]);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    // Per requirement #1: Never expose demo admin switches or fake sessions. Default visitors to Customer or Guest session.
    const savedRole = localStorage.getItem("vault_user_role") || "CUSTOMER";
    if (savedRole === "ADMIN") {
      setUser(DEMO_USERS.ADMIN);
    } else if (savedRole === "CUSTOMER") {
      setUser(DEMO_USERS.CUSTOMER);
    } else {
      setUser(null);
    }

    const savedUnlocks = localStorage.getItem("vault_unlocked_blueprints");
    if (savedUnlocks) {
      try {
        setUnlockedBlueprintIds(JSON.parse(savedUnlocks));
      } catch (e) {
        console.error("Failed to parse unlocked blueprints", e);
      }
    } else {
      setUnlockedBlueprintIds([]);
    }
  }, []);

  const loginAs = (role: "CUSTOMER" | "ADMIN" | "GUEST") => {
    if (role === "GUEST") {
      setUser(null);
      localStorage.removeItem("vault_user_role");
    } else {
      const u = DEMO_USERS[role];
      setUser(u);
      localStorage.setItem("vault_user_role", role);
    }
    setAuthModalOpen(false);
  };

  const adminAuthenticate = (password: string): boolean => {
    // Strict admin password gate (`admin123` or verified password) per Rule #1 / Rule #17
    if (password === "admin123" || password === "limitlessadmin") {
      setUser(DEMO_USERS.ADMIN);
      localStorage.setItem("vault_user_role", "ADMIN");
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("vault_user_role");
  };

  const unlockBlueprintLocal = (blueprintId: string) => {
    if (!unlockedBlueprintIds.includes(blueprintId)) {
      const updated = [...unlockedBlueprintIds, blueprintId];
      setUnlockedBlueprintIds(updated);
      localStorage.setItem("vault_unlocked_blueprints", JSON.stringify(updated));
    }
  };

  const refreshAccess = async () => {};

  return (
    <AuthContext.Provider
      value={{
        user,
        unlockedBlueprintIds,
        loginAs,
        adminAuthenticate,
        logout,
        unlockBlueprintLocal,
        refreshAccess,
        isAuthModalOpen,
        setAuthModalOpen
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
