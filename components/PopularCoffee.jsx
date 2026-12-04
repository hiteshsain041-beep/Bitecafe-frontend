import { useState, useEffect, useCallback } from "react";
import ProductScroller from "@/components/ProductScroller";
import { fetchFoods, apiErrorMessage } from "@/lib/api";
import { useCart } from "@/context/CartContext";

export default function PopularCoffee() {
  const { addToCart } = useCart();

  const [coffees, setCoffees] = useState([]);
  const [loading,  setLoading] = useState(true);
  const [error,    setError]   = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const foods = await fetchFoods();
      const coffee = foods
        .filter((f) => f.category === "coffee" && f.isAvailable)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);
      setCoffees(coffee);
    } catch (err) {
      setError(apiErrorMessage(err, "Could not load our specialties."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <section id="menu" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">

        {/* ── Section header ── */}
        <div className="text-center mb-14">
          <p className="section-tag mb-3">Our Specialties</p>

          {/* Ornament */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-px bg-coffee-100" />
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-mocha">
              <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
            </svg>
            <span className="w-10 h-px bg-coffee-100" />
          </div>

          <h2 className="section-title mb-4">
            Popular <span className="text-gradient italic">Coffee</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Our most-loved handcrafted brews — made fresh to order with single-origin
            beans and artisan technique.
          </p>
        </div>

        {/* ── Loading skeletons ── */}
        {loading && (
          <div className="flex gap-6 overflow-hidden">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="shrink-0 w-[82vw] sm:w-[46vw] lg:w-[calc(25%-18px)]">
                <div className="product-card flex flex-col h-full animate-pulse">
                  <div className="h-52 bg-cream-200 rounded-t-2xl" />
                  <div className="p-5 flex flex-col gap-3">
                    <div className="h-3 bg-cream-200 rounded-full w-2/3" />
                    <div className="h-5 bg-cream-200 rounded-full w-full" />
                    <div className="h-3 bg-cream-200 rounded-full w-4/6" />
                    <div className="flex justify-between items-center mt-2">
                      <div className="h-7 w-16 bg-cream-200 rounded-full" />
                      <div className="h-9 w-28 bg-cream-200 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Error state ── */}
        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
            <span className="text-4xl">⚠️</span>
            <p className="font-poppins text-coffee-200 text-sm max-w-xs">{error}</p>
            <button onClick={load}
                    className="btn-outline">
              Try Again
            </button>
          </div>
        )}

        {/* ── Empty state ── */}
        {!loading && !error && coffees.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
            <span className="text-5xl">☕</span>
            <p className="font-poppins text-coffee-200 text-sm max-w-xs">
              Our coffee menu is being updated. Check back soon!
            </p>
          </div>
        )}

        {/* ── Horizontal product scroller ── */}
        {!loading && !error && coffees.length > 0 && (
          <ProductScroller
            items={coffees}
            onAddToCart={(item) => addToCart(item)}
          />
        )}

        {/* ── View full menu CTA ── */}
        <div className="flex justify-center mt-12">
          <a href="/menu" className="btn-outline">
            View Full Menu
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 className="w-4 h-4">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
