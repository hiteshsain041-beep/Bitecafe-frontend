import { useState, useEffect, useCallback } from "react";
import Head from "next/head";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import toast from "react-hot-toast";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const STATUS_FILTERS = ["All", "Unread", "Read", "Replied"];

const STATUS_STYLES = {
  unread:  "bg-red-100 text-red-700",
  read:    "bg-blue-100 text-blue-700",
  replied: "bg-green-100 text-green-700",
};

const STATUS_LABELS = { unread: "Unread", read: "Read", replied: "Replied" };

function fmt(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });
}

export default function MessagesPage() {
  const [messages,  setMessages]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState("");
  const [filter,    setFilter]    = useState("All");

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const qs  = filter !== "All" ? `?status=${filter.toLowerCase()}` : "";
      const res  = await fetch(`${API}/api/contact${qs}`, { credentials: "include" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch");
      setMessages(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { fetchMessages(); }, [fetchMessages]);

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete message from "${name}"? This cannot be undone.`)) return;
    const tid = toast.loading("Deleting…");
    try {
      const res  = await fetch(`${API}/api/contact/${id}`, {
        method: "DELETE", credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Delete failed");
      toast.success("Message deleted", { id: tid });
      fetchMessages();
    } catch (err) {
      toast.error(err.message, { id: tid });
    }
  };

  const unreadCount = messages.filter((m) => m.status === "unread").length;

  return (
    <>
      <Head>
        <title>Contact Messages — Bite Cafe Admin</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <AdminLayout title="Contact Messages">

        {/* ── Page header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <p className="font-poppins text-sm text-gray-400 mt-0.5">
              {loading ? "Loading…" : `${messages.length} message${messages.length !== 1 ? "s" : ""}${filter !== "All" ? ` · ${filter}` : ""}`}
              {unreadCount > 0 && filter === "All" && (
                <span className="ml-2 bg-red-100 text-red-700 font-semibold
                                 px-2 py-0.5 rounded-full text-xs">
                  {unreadCount} unread
                </span>
              )}
            </p>
          </div>
        </div>

        {/* ── Status filters ── */}
        <div className="flex flex-wrap gap-2 mb-6">
          {STATUS_FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
                    className={`font-poppins text-sm font-semibold px-4 py-2 rounded-full
                                border-2 transition-all duration-200
                                ${filter === f
                                  ? "bg-coffee-500 border-coffee-500 text-cream-100 shadow-sm"
                                  : "bg-white border-gray-200 text-coffee-400 hover:border-coffee-300"
                                }`}>
              {f}
            </button>
          ))}
        </div>

        {/* ── Error ── */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6
                          font-poppins text-sm text-red-700">⚠️ {error}</div>
        )}

        {/* ── Loading skeleton ── */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm
                          animate-pulse h-64" />
        ) : messages.length === 0 ? (
          /* ── Empty state ── */
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white
                          rounded-2xl border border-gray-100 shadow-sm">
            <div className="text-5xl mb-4">📬</div>
            <p className="font-playfair font-bold text-xl text-coffee-500 mb-1">
              No messages yet
            </p>
            <p className="font-poppins text-sm text-gray-400">
              {filter !== "All" ? `No ${filter.toLowerCase()} messages.` : "Customer messages will appear here."}
            </p>
          </div>
        ) : (
          /* ── Messages table ── */
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["Name / Email", "Subject", "Date", "Status", "Actions"].map((h) => (
                      <th key={h} className="text-left px-5 py-3.5 font-poppins font-semibold
                                             text-xs text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {messages.map((m) => (
                    <tr key={m._id}
                        className={`transition-colors hover:bg-gray-50/60
                                    ${m.status === "unread" ? "bg-blue-50/30" : ""}`}>
                      <td className="px-5 py-4">
                        <p className={`font-poppins font-semibold text-coffee-500 leading-tight
                                       ${m.status === "unread" ? "font-bold" : ""}`}>
                          {m.name}
                        </p>
                        <p className="font-poppins text-xs text-gray-400 mt-0.5">{m.email}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-poppins text-coffee-400 line-clamp-1 max-w-[220px]">
                          {m.subject}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-poppins text-xs text-gray-400 whitespace-nowrap">
                          {fmt(m.createdAt)}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`font-poppins text-xs font-bold px-2.5 py-1
                                         rounded-full ${STATUS_STYLES[m.status] || "bg-gray-100 text-gray-600"}`}>
                          {STATUS_LABELS[m.status] || m.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Link href={`/admin/messages/${m._id}`}
                                className="p-2 rounded-lg bg-coffee-500/8 text-coffee-500
                                           hover:bg-coffee-500 hover:text-cream-100
                                           transition-all duration-200" title="View & Reply">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                 strokeWidth="2" className="w-4 h-4" strokeLinecap="round"
                                 strokeLinejoin="round">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                              <circle cx="12" cy="12" r="3"/>
                            </svg>
                          </Link>
                          <button onClick={() => handleDelete(m._id, m.name)}
                                  className="p-2 rounded-lg bg-red-50 text-red-500
                                             hover:bg-red-500 hover:text-white
                                             transition-all duration-200" title="Delete">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                 strokeWidth="2" className="w-4 h-4" strokeLinecap="round"
                                 strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6"/>
                              <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"/>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden divide-y divide-gray-100">
              {messages.map((m) => (
                <div key={m._id}
                     className={`p-4 ${m.status === "unread" ? "bg-blue-50/40" : ""}`}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1 min-w-0">
                      <p className={`font-poppins font-semibold text-sm text-coffee-500 truncate
                                     ${m.status === "unread" ? "font-bold" : ""}`}>
                        {m.name}
                      </p>
                      <p className="font-poppins text-xs text-gray-400 truncate">{m.email}</p>
                    </div>
                    <span className={`font-poppins text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0
                                     ${STATUS_STYLES[m.status]}`}>
                      {STATUS_LABELS[m.status]}
                    </span>
                  </div>
                  <p className="font-poppins text-xs text-coffee-400 mb-3 line-clamp-1">
                    {m.subject}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-poppins text-[11px] text-gray-400">{fmt(m.createdAt)}</span>
                    <div className="flex gap-2">
                      <Link href={`/admin/messages/${m._id}`}
                            className="p-2 rounded-lg bg-coffee-500/8 text-coffee-500
                                       hover:bg-coffee-500 hover:text-cream-100 transition-all">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                             className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      </Link>
                      <button onClick={() => handleDelete(m._id, m.name)}
                              className="p-2 rounded-lg bg-red-50 text-red-500
                                         hover:bg-red-500 hover:text-white transition-all">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                             className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"/>
                          <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </AdminLayout>
    </>
  );
}
