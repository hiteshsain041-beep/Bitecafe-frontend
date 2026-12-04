import { useState, useEffect, useCallback } from "react";
import Head from "next/head";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import toast from "react-hot-toast";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const STATUS_FILTERS = [
  "All", "Pending", "Confirmed", "Preparing",
  "Ready for Pickup", "Picked Up", "Cancelled",
];

const ORDER_STATUS_STYLES = {
  Pending:            "bg-yellow-100  text-yellow-700",
  Confirmed:          "bg-blue-100    text-blue-700",
  Preparing:          "bg-orange-100  text-orange-700",
  "Ready for Pickup": "bg-purple-100  text-purple-700",
  "Picked Up":        "bg-green-100   text-green-700",
  Cancelled:          "bg-red-100     text-red-700",
};

const PAY_STATUS_STYLES = {
  Pending:  "bg-gray-100   text-gray-600",
  Paid:     "bg-green-100  text-green-700",
  Failed:   "bg-red-100    text-red-700",
  Refunded: "bg-orange-100 text-orange-700",
};

function fmt(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });
}

export default function AdminOrdersPage() {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");
  const [filter,  setFilter]  = useState("All");
  const [search,  setSearch]  = useState("");

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const qs = new URLSearchParams();
      if (filter !== "All")  qs.set("status", filter);
      if (search.trim())     qs.set("search", search.trim());
      const res  = await fetch(`${API}/api/orders?${qs}`, { credentials: "include" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch orders");
      setOrders(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter, search]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const handleStatusChange = async (orderId, newStatus) => {
    const tid = toast.loading("Updating…");
    try {
      const res  = await fetch(`${API}/api/orders/${orderId}/status`, {
        method:      "PUT",
        credentials: "include",
        headers:     { "Content-Type": "application/json" },
        body:        JSON.stringify({ orderStatus: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
      toast.success(`Status → ${newStatus}`, { id: tid });
      fetchOrders();
    } catch (err) {
      toast.error(err.message, { id: tid });
    }
  };

  return (
    <>
      <Head>
        <title>Orders — Bite Cafe Admin</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <AdminLayout title="Orders">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <p className="font-poppins text-sm text-gray-400">
            {loading ? "Loading…" : `${orders.length} order${orders.length !== 1 ? "s" : ""}`}
          </p>
        </div>

        {/* Search + filter toolbar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6
                        flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4
                            text-gray-400 pointer-events-none" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
            <input type="text" value={search}
                   onChange={(e) => setSearch(e.target.value)}
                   placeholder="Search by order # or customer name…"
                   className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200
                              rounded-xl font-poppins text-sm text-coffee-500
                              placeholder:text-gray-400 outline-none
                              focus:border-caramel focus:ring-2 focus:ring-caramel/20
                              transition-all duration-200" />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}
                  className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl
                             font-poppins text-sm text-coffee-500 outline-none cursor-pointer
                             focus:border-caramel focus:ring-2 focus:ring-caramel/20">
            {STATUS_FILTERS.map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6
                          font-poppins text-sm text-red-700">⚠️ {error}</div>
        )}

        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm
                          animate-pulse h-64" />
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white
                          rounded-2xl border border-gray-100 shadow-sm">
            <div className="text-5xl mb-4">📦</div>
            <p className="font-playfair font-bold text-xl text-coffee-500 mb-1">No orders yet</p>
            <p className="font-poppins text-sm text-gray-400">
              Paid orders from customers will appear here.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["Order #", "Customer", "Phone", "Date", "Total", "Payment", "Status", "Actions"].map((h) => (
                      <th key={h} className="text-left px-4 py-3.5 font-poppins font-semibold
                                             text-xs text-gray-500 uppercase tracking-wider whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((o) => (
                    <tr key={o._id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="px-4 py-3.5">
                        <span className="font-poppins font-bold text-xs text-caramel">
                          {o.orderNumber}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-poppins font-semibold text-coffee-500 leading-tight">
                          {o.customerName}
                        </p>
                        <p className="font-poppins text-xs text-gray-400">{o.email}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-poppins text-xs text-coffee-400">{o.phone}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-poppins text-xs text-gray-400 whitespace-nowrap">
                          {fmt(o.createdAt)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-poppins font-bold text-coffee-500">₹{o.totalAmount}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`font-poppins text-[11px] font-bold px-2.5 py-1
                                         rounded-full ${PAY_STATUS_STYLES[o.paymentStatus] || ""}`}>
                          {o.paymentStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={o.orderStatus}
                          onChange={(e) => handleStatusChange(o._id, e.target.value)}
                          disabled={o.orderStatus === "Picked Up" || o.orderStatus === "Cancelled"}
                          className={`font-poppins text-xs font-bold px-3 py-1.5 rounded-full
                                      border-0 outline-none cursor-pointer
                                      disabled:cursor-not-allowed disabled:opacity-70
                                      ${ORDER_STATUS_STYLES[o.orderStatus] || "bg-gray-100 text-gray-600"}`}
                        >
                          {STATUS_FILTERS.filter((s) => s !== "All").map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3.5">
                        <Link href={`/admin/orders/${o._id}`}
                              className="p-2 rounded-lg bg-coffee-500/8 text-coffee-500
                                         hover:bg-coffee-500 hover:text-cream-100
                                         transition-all duration-200 inline-flex" title="View Details">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                               className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                          </svg>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden divide-y divide-gray-100">
              {orders.map((o) => (
                <div key={o._id} className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="font-poppins font-bold text-xs text-caramel">{o.orderNumber}</p>
                      <p className="font-poppins font-semibold text-sm text-coffee-500">{o.customerName}</p>
                      <p className="font-poppins text-xs text-gray-400">{o.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-poppins font-bold text-sm text-coffee-500">₹{o.totalAmount}</p>
                      <span className={`font-poppins text-[10px] font-bold px-2 py-0.5 rounded-full
                                       ${PAY_STATUS_STYLES[o.paymentStatus] || ""}`}>
                        {o.paymentStatus}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <select
                      value={o.orderStatus}
                      onChange={(e) => handleStatusChange(o._id, e.target.value)}
                      disabled={o.orderStatus === "Picked Up" || o.orderStatus === "Cancelled"}
                      className={`font-poppins text-xs font-bold px-3 py-1.5 rounded-full
                                  border-0 outline-none cursor-pointer
                                  ${ORDER_STATUS_STYLES[o.orderStatus] || "bg-gray-100 text-gray-600"}`}
                    >
                      {STATUS_FILTERS.filter((s) => s !== "All").map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <Link href={`/admin/orders/${o._id}`}
                          className="p-2 rounded-lg bg-coffee-500/8 text-coffee-500
                                     hover:bg-coffee-500 hover:text-cream-100 transition-all">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                           className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    </Link>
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
