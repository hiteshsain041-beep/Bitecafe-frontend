import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import FoodTable   from "@/components/admin/FoodTable";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const CATEGORIES = ["All", "Coffee", "Tea", "Burgers", "Pizza", "Desserts", "Other"];

export default function FoodManagement() {
  const [foods,       setFoods]       = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState("");
  const [search,      setSearch]      = useState("");
  const [filterCat,   setFilterCat]   = useState("All");
  const [filterAvail, setFilterAvail] = useState("All");

  const fetchFoods = async () => {
    setLoading(true);
    setError("");
    try {
      const res  = await fetch(`${API}/api/food`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch");
      setFoods(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchFoods(); }, []);

  // ── Filtered list ──────────────────────────────────────────────────────────
  const filtered = foods.filter((f) => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
                        f.category.toLowerCase().includes(search.toLowerCase());
    const matchCat    = filterCat === "All" || f.category === filterCat;
    const matchAvail  =
      filterAvail === "All"       ? true :
      filterAvail === "Available" ? f.isAvailable :
                                    !f.isAvailable;
    return matchSearch && matchCat && matchAvail;
  });

  return (
    <>
      <Head>
        <title>Food Management — Bite Cafe Admin</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <AdminLayout title="Food Management">

        {/* ── Page header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <p className="font-poppins text-sm text-gray-400">
              {loading ? "Loading…" : `${filtered.length} item${filtered.length !== 1 ? "s" : ""} found`}
            </p>
          </div>
          <Link href="/admin/food/add"
                className="inline-flex items-center gap-2 bg-coffee-500 text-cream-100
                           font-poppins font-semibold text-sm px-5 py-2.5 rounded-full
                           hover:bg-caramel transition-colors duration-200 shadow-sm
                           self-start sm:self-auto">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                 className="w-4 h-4" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5"  y1="12" x2="19" y2="12"/>
            </svg>
            Add Food
          </Link>
        </div>

        {/* ── Filters ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6
                        flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400
                            pointer-events-none" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or category…"
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200
                         rounded-xl font-poppins text-sm text-coffee-500
                         placeholder:text-gray-400 outline-none
                         focus:border-caramel focus:ring-2 focus:ring-caramel/20
                         transition-all duration-200"
            />
          </div>

          {/* Category filter */}
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl
                       font-poppins text-sm text-coffee-500 outline-none cursor-pointer
                       focus:border-caramel focus:ring-2 focus:ring-caramel/20
                       transition-all duration-200"
          >
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>

          {/* Availability filter */}
          <select
            value={filterAvail}
            onChange={(e) => setFilterAvail(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl
                       font-poppins text-sm text-coffee-500 outline-none cursor-pointer
                       focus:border-caramel focus:ring-2 focus:ring-caramel/20
                       transition-all duration-200"
          >
            {["All", "Available", "Unavailable"].map((v) => <option key={v}>{v}</option>)}
          </select>
        </div>

        {/* ── Error ── */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6
                          font-poppins text-sm text-red-700">
            ⚠️ {error}
          </div>
        )}

        {/* ── Table / skeleton ── */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm
                          animate-pulse h-64" />
        ) : (
          <FoodTable foods={filtered} onRefresh={fetchFoods} showAll />
        )}

      </AdminLayout>
    </>
  );
}
