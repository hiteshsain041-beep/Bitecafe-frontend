import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import StatsCard   from "@/components/admin/StatsCard";
import FoodTable   from "@/components/admin/FoodTable";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const CATEGORIES = ["Coffee", "Tea", "Burgers", "Pizza", "Desserts", "Other"];

export default function AdminDashboard() {
  const [foods,   setFoods]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  const fetchFoods = async () => {
    setLoading(true);
    setError("");
    try {
      const res  = await fetch(`${API}/api/food`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch food items");
      setFoods(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFoods(); }, []);

  // ── Derived stats ──────────────────────────────────────────────────────────
  const total       = foods.length;
  const available   = foods.filter((f) => f.isAvailable).length;
  const unavailable = total - available;
  const categories  = [...new Set(foods.map((f) => f.category))].length;

  const stats = [
    {
      label: "Total Food Items",
      value: total,
      color: "coffee",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             className="w-6 h-6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 010 8h-1"/>
          <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
          <line x1="6" y1="1" x2="6" y2="4"/>
          <line x1="10" y1="1" x2="10" y2="4"/>
          <line x1="14" y1="1" x2="14" y2="4"/>
        </svg>
      ),
    },
    {
      label: "Available Items",
      value: available,
      color: "green",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             className="w-6 h-6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      ),
    },
    {
      label: "Unavailable Items",
      value: unavailable,
      color: "red",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             className="w-6 h-6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
        </svg>
      ),
    },
    {
      label: "Total Categories",
      value: categories,
      color: "caramel",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             className="w-6 h-6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7"/>
          <rect x="14" y="3" width="7" height="7"/>
          <rect x="14" y="14" width="7" height="7"/>
          <rect x="3" y="14" width="7" height="7"/>
        </svg>
      ),
    },
  ];

  return (
    <>
      <Head>
        <title>Dashboard — Bite Cafe Admin</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <AdminLayout title="Dashboard">

        {/* ── Welcome bar ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-playfair font-bold text-2xl text-coffee-500">
              Welcome back 👋
            </h2>
            <p className="font-poppins text-sm text-gray-400 mt-1">
              Here&apos;s what&apos;s happening at Bite Cafe today.
            </p>
          </div>
          <Link href="/admin/food/add"
                className="inline-flex items-center gap-2 bg-coffee-500 text-cream-100
                           font-poppins font-semibold text-sm px-5 py-2.5 rounded-full
                           hover:bg-caramel transition-colors duration-200 shadow-sm
                           hover:shadow-md whitespace-nowrap self-start sm:self-auto">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                 className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5"  y1="12" x2="19" y2="12"/>
            </svg>
            Add Food Item
          </Link>
        </div>

        {/* ── Stats cards ── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {[1,2,3,4].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100
                                      animate-pulse h-32" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {stats.map((s) => (
              <StatsCard key={s.label} {...s} />
            ))}
          </div>
        )}

        {/* ── Category breakdown ── */}
        {!loading && foods.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
            <h3 className="font-playfair font-bold text-lg text-coffee-500 mb-4">
              Items by Category
            </h3>
            <div className="flex flex-wrap gap-3">
              {CATEGORIES.map((cat) => {
                const count = foods.filter((f) => f.category === cat).length;
                if (!count) return null;
                return (
                  <div key={cat}
                       className="flex items-center gap-2 bg-gray-50 border border-gray-200
                                  rounded-full px-4 py-2">
                    <span className="font-poppins font-semibold text-sm text-coffee-500">
                      {cat}
                    </span>
                    <span className="font-poppins font-bold text-xs bg-coffee-500
                                     text-cream-100 px-2 py-0.5 rounded-full">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Error state ── */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-8
                          flex items-start gap-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <div>
              <p className="font-poppins font-semibold text-red-700 text-sm">
                Could not connect to backend
              </p>
              <p className="font-poppins text-xs text-red-500 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* ── Recent food items ── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-playfair font-bold text-lg text-coffee-500">
              Recent Food Items
            </h3>
            {foods.length > 5 && (
              <Link href="/admin/food"
                    className="font-poppins text-sm font-semibold text-caramel
                               hover:text-coffee-500 transition-colors">
                View all →
              </Link>
            )}
          </div>
          <FoodTable foods={foods} onRefresh={fetchFoods} showAll={false} />
        </div>

      </AdminLayout>
    </>
  );
}
