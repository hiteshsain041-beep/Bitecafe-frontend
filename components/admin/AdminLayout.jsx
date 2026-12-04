import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useAdmin } from "@/context/AdminContext";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AdminLayout({ children, title = "Admin" }) {
  const router  = useRouter();
  const { admin, loading, logout } = useAdmin();
  const [sidebarOpen,  setSidebarOpen]  = useState(false);
  const [unreadCount,  setUnreadCount]  = useState(0);

  /* ── Poll unread count every 30 s while logged in ── */
  useEffect(() => {
    if (!admin) return;
    const fetchCount = async () => {
      try {
        const res  = await fetch(`${API}/api/contact/unread-count`, { credentials: "include" });
        const data = await res.json();
        if (res.ok) setUnreadCount(data.count || 0);
      } catch {}
    };
    fetchCount();
    const id = setInterval(fetchCount, 30000);
    return () => clearInterval(id);
  }, [admin]);

  const navItems = [
    {
      label: "Dashboard",
      href:  "/admin",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
          <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
        </svg>
      ),
    },
    {
      label: "Food Items",
      href:  "/admin/food",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 010 8h-1"/>
          <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
          <line x1="6" y1="1" x2="6" y2="4"/>
          <line x1="10" y1="1" x2="10" y2="4"/>
          <line x1="14" y1="1" x2="14" y2="4"/>
        </svg>
      ),
    },
    {
      label: "Messages",
      href:  "/admin/messages",
      badge: unreadCount,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
    },
    {
      label: "Orders",
      href:  "/admin/orders",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
          <rect x="9" y="3" width="6" height="4" rx="1" strokeLinecap="round"/>
          <path d="M9 12h6M9 16h4" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      label: "Change Password",
      href:  "/admin/change-password",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0110 0v4"/>
        </svg>
      ),
    },
  ];

  const isActive = (href) =>
    href === "/admin"
      ? router.pathname === "/admin"
      : router.pathname.startsWith(href);

  /* ── Auth guard ── */
  useEffect(() => {
    if (!loading && (!admin || admin.role !== "admin")) {
      router.replace("/admin/login");
    }
  }, [admin, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-coffee-500/20 border-t-coffee-500
                          rounded-full animate-spin" />
          <p className="font-poppins text-sm text-coffee-200">Verifying session…</p>
        </div>
      </div>
    );
  }

  if (!admin || admin.role !== "admin") return null;

  return (
    <div className="min-h-screen bg-gray-50 font-poppins flex">

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-coffee-500/50 backdrop-blur-sm lg:hidden"
             onClick={() => setSidebarOpen(false)} />
      )}

      {/* ═══ SIDEBAR ═══ */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-coffee-500 z-30 flex flex-col
                         transition-transform duration-300
                         ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                         lg:translate-x-0 lg:static lg:z-auto`}>

        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <div className="w-9 h-9 bg-caramel rounded-xl flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"
                 className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8h1a4 4 0 010 8h-1"/>
              <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
              <line x1="6" y1="1" x2="6" y2="4"/>
              <line x1="10" y1="1" x2="10" y2="4"/>
              <line x1="14" y1="1" x2="14" y2="4"/>
            </svg>
          </div>
          <div className="leading-tight">
            <p className="font-playfair font-bold text-cream-100 text-base">Bite Cafe</p>
            <p className="text-[10px] font-poppins font-semibold text-cream-200/60
                          uppercase tracking-widest">Admin Panel</p>
          </div>
          <button onClick={() => setSidebarOpen(false)}
                  className="ml-auto lg:hidden text-cream-200/70 hover:text-cream-100 transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                 className="w-4 h-4" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
          {navItems.map(({ label, href, icon, badge }) => (
            <Link key={href} href={href} onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-poppins
                              font-medium text-sm transition-all duration-200
                              ${isActive(href)
                                ? "bg-caramel text-cream-100 shadow-md shadow-black/20"
                                : "text-cream-100/60 hover:bg-white/10 hover:text-cream-100"
                              }`}>
              {icon}
              <span className="flex-1">{label}</span>
              {badge > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold
                                 min-w-[18px] h-[18px] flex items-center justify-center
                                 rounded-full px-1">
                  {badge > 99 ? "99+" : badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div className="px-6 py-5 border-t border-white/10">
          <Link href="/"
                className="flex items-center gap-2 text-cream-100/50 hover:text-cream-100
                           text-xs font-poppins font-semibold transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Website
          </Link>
        </div>
      </aside>

      {/* ═══ MAIN AREA ═══ */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200
                           flex items-center justify-between px-6 py-4 shadow-sm">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)}
                    className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-5 h-5 text-coffee-500" strokeLinecap="round">
                <path d="M3 12h18M3 6h18M3 18h18"/>
              </svg>
            </button>
            <h1 className="font-playfair font-bold text-xl text-coffee-500">{title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="font-poppins font-semibold text-sm text-coffee-500">{admin.name}</p>
              <p className="font-poppins text-xs text-gray-400">{admin.email}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-coffee-500 flex items-center
                            justify-center text-cream-100 font-playfair font-bold text-sm shrink-0">
              {admin.name?.charAt(0).toUpperCase() || "A"}
            </div>
            <button onClick={logout} title="Log out"
                    className="p-2.5 rounded-xl bg-gray-100 text-coffee-400
                               hover:bg-red-500 hover:text-white transition-all duration-200">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
