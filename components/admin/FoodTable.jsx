import Image from "next/image";
import Link  from "next/link";
import toast from "react-hot-toast";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const CATEGORY_COLORS = {
  Coffee:   "bg-amber-100   text-amber-700",
  Tea:      "bg-green-100   text-green-700",
  Burgers:  "bg-orange-100  text-orange-700",
  Pizza:    "bg-red-100     text-red-600",
  Desserts: "bg-pink-100    text-pink-700",
  Other:    "bg-gray-100    text-gray-600",
};

export default function FoodTable({ foods, onRefresh, showAll = true }) {
  const displayed = showAll ? foods : foods.slice(0, 5);

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    const tid = toast.loading("Deleting…");
    try {
      const res = await fetch(`${API}/api/food/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Delete failed");
      toast.success("Food item deleted", { id: tid });
      onRefresh?.();
    } catch (err) {
      toast.error(err.message, { id: tid });
    }
  };

  const handleToggleAvailability = async (item) => {
    const tid = toast.loading("Updating…");
    try {
      const res = await fetch(`${API}/api/food/${item._id}`, {
        method:      "PUT",
        credentials: "include",
        headers:     { "Content-Type": "application/json" },
        body:        JSON.stringify({ isAvailable: !item.isAvailable }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
      toast.success(`Marked as ${!item.isAvailable ? "available" : "unavailable"}`, { id: tid });
      onRefresh?.();
    } catch (err) {
      toast.error(err.message, { id: tid });
    }
  };

  if (!foods.length) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
        <div className="text-5xl mb-4">🍽️</div>
        <p className="font-playfair font-bold text-xl text-coffee-500 mb-1">No food items yet</p>
        <p className="font-poppins text-sm text-gray-400 mb-4">
          Add your first item to get started.
        </p>
        <Link href="/admin/food/add"
              className="inline-flex items-center gap-2 bg-coffee-500 text-cream-100
                         font-poppins font-semibold text-sm px-5 py-2.5 rounded-full
                         hover:bg-caramel transition-colors duration-200">
          + Add Food
        </Link>
      </div>
    );
  }

  return (
    /* Mobile cards + desktop table hybrid */
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

      {/* ── Desktop table ── */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {["Image", "Name", "Category", "Price", "Status", "Actions"].map((h) => (
                <th key={h} className="text-left px-5 py-3.5 font-poppins font-semibold
                                       text-xs text-gray-500 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {displayed.map((item) => (
              <tr key={item._id} className="hover:bg-gray-50/60 transition-colors">
                {/* Image */}
                <td className="px-5 py-3.5">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-cream-100 shrink-0">
                    {item.image?.url ? (
                      <Image src={item.image.url} alt={item.name} fill
                             sizes="48px"
                             className="object-cover" unoptimized />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xl">🍽️</div>
                    )}
                  </div>
                </td>
                {/* Name */}
                <td className="px-5 py-3.5">
                  <p className="font-poppins font-semibold text-coffee-500 leading-tight">{item.name}</p>
                  {item.description && (
                    <p className="font-poppins text-xs text-gray-400 mt-0.5 line-clamp-1 max-w-[200px]">
                      {item.description}
                    </p>
                  )}
                </td>
                {/* Category */}
                <td className="px-5 py-3.5">
                  <span className={`font-poppins text-xs font-semibold px-2.5 py-1 rounded-full
                                   ${CATEGORY_COLORS[item.category] || CATEGORY_COLORS.Other}`}>
                    {item.category}
                  </span>
                </td>
                {/* Price */}
                <td className="px-5 py-3.5">
                  <span className="font-poppins font-bold text-coffee-500">₹{item.price}</span>
                </td>
                {/* Availability toggle */}
                <td className="px-5 py-3.5">
                  <button
                    onClick={() => handleToggleAvailability(item)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full
                                transition-colors duration-200 focus:outline-none
                                ${item.isAvailable ? "bg-green-500" : "bg-gray-300"}`}
                    title={item.isAvailable ? "Mark unavailable" : "Mark available"}
                  >
                    <span className={`inline-block w-4 h-4 bg-white rounded-full shadow
                                     transition-transform duration-200
                                     ${item.isAvailable ? "translate-x-6" : "translate-x-1"}`} />
                  </button>
                </td>
                {/* Actions */}
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/food/${item._id}`}
                          className="p-2 rounded-lg bg-coffee-500/8 text-coffee-500
                                     hover:bg-coffee-500 hover:text-cream-100
                                     transition-all duration-200" title="Edit">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                           className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                    </Link>
                    <button
                      onClick={() => handleDelete(item._id, item.name)}
                      className="p-2 rounded-lg bg-red-50 text-red-500
                                 hover:bg-red-500 hover:text-white
                                 transition-all duration-200" title="Delete">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                           className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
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

      {/* ── Mobile cards ── */}
      <div className="md:hidden divide-y divide-gray-100">
        {displayed.map((item) => (
          <div key={item._id} className="flex items-center gap-4 p-4">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-cream-100 shrink-0">
              {item.image?.url ? (
                <Image src={item.image.url} alt={item.name} fill
                       sizes="64px"
                       className="object-cover" unoptimized />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl">🍽️</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-poppins font-semibold text-coffee-500 text-sm truncate">{item.name}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={`font-poppins text-[10px] font-bold px-2 py-0.5 rounded-full
                                 ${CATEGORY_COLORS[item.category] || CATEGORY_COLORS.Other}`}>
                  {item.category}
                </span>
                <span className="font-poppins font-bold text-xs text-coffee-500">₹{item.price}</span>
                <span className={`font-poppins text-[10px] font-semibold px-2 py-0.5 rounded-full
                                 ${item.isAvailable ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                  {item.isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <Link href={`/admin/food/${item._id}`}
                    className="p-2 rounded-lg bg-coffee-500/8 text-coffee-500
                               hover:bg-coffee-500 hover:text-cream-100 transition-all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="w-3.5 h-3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </Link>
              <button
                onClick={() => handleDelete(item._id, item.name)}
                className="p-2 rounded-lg bg-red-50 text-red-500
                           hover:bg-red-500 hover:text-white transition-all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="w-3.5 h-3.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
