import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";

const API          = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const router = useRouter();

  const [admin,   setAdmin]   = useState(null);   // null = unknown, false = not logged in
  const [loading, setLoading] = useState(true);   // true while /me is in-flight

  // ── Check session on mount (reads HttpOnly cookie via /api/admin/me) ─────────
  const checkSession = useCallback(async () => {
    try {
      const res  = await fetch(`${API}/api/admin/me`, { credentials: "include" });
      if (res.ok) {
        const data = await res.json();
        setAdmin(data.data);
      } else {
        setAdmin(false);
      }
    } catch {
      setAdmin(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { checkSession(); }, [checkSession]);

  // ── Login ──────────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    const res  = await fetch(`${API}/api/admin/login`, {
      method:      "POST",
      credentials: "include",          // allow backend to set the cookie
      headers:     { "Content-Type": "application/json" },
      body:        JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");
    setAdmin(data.data);
    return data.data;
  };

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      await fetch(`${API}/api/admin/logout`, {
        method:      "POST",
        credentials: "include",
      });
    } catch {
      // Even if the request fails, clear local state and redirect
    }
    setAdmin(false);
    router.replace("/admin/login");
  };

  return (
    <AdminContext.Provider value={{ admin, loading, login, logout, checkSession }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used inside <AdminProvider>");
  return ctx;
}
