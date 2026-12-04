import { useState, useEffect, useMemo, useCallback } from "react";
import Head from "next/head";
import Navbar          from "@/components/Navbar";
import Footer          from "@/components/Footer";
import MenuCard        from "@/components/MenuCard";
import CategoryFilter  from "@/components/CategoryFilter";
import ProductScroller from "@/components/ProductScroller";
import { fetchFoods, apiErrorMessage } from "@/lib/api";
import { useCart } from "@/context/CartContext";

// ── UI-only constants (no food data here — that comes from MongoDB) ────────────
const menuCategories = [
  { id: "all",      label: "All Items", emoji: "🍽️" },
  { id: "coffee",   label: "Coffee",    emoji: "☕" },
  { id: "tea",      label: "Tea",       emoji: "🍵" },
  { id: "burgers",  label: "Burgers",   emoji: "🍔" },
  { id: "pizza",    label: "Pizza",     emoji: "🍕" },
  { id: "desserts", label: "Desserts",  emoji: "🍰" },
  { id: "other",    label: "Other",     emoji: "🍴" },
];

const SORT_OPTIONS = [
  { value: "default",    label: "Featured"          },
  { value: "price-asc",  label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating",     label: "Top Rated"         },
  { value: "popular",    label: "Most Popular"      },
];

// ── Skeleton card for loading state ───────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="product-card flex flex-col h-full animate-pulse">
      <div className="h-52 bg-cream-200 rounded-t-2xl" />
      <div className="p-5 flex flex-col gap-3">
        <div className="h-3 bg-cream-200 rounded-full w-2/3" />
        <div className="h-5 bg-cream-200 rounded-full w-full" />
        <div className="h-3 bg-cream-200 rounded-full w-5/6" />
        <div className="h-3 bg-cream-200 rounded-full w-4/6" />
        <div className="flex justify-between items-center mt-2">
          <div className="h-7 w-16 bg-cream-200 rounded-full" />
          <div className="h-9 w-28 bg-cream-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery,    setSearchQuery]    = useState("");
  const [sortBy,         setSortBy]         = useState("default");
  const [cartToast,      setCartToast]      = useState(null);

  // ── API state ────────────────────────────────────────────────────────────────
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  const { cartCount, addToCart } = useCart();

  // ── Fetch real food from MongoDB ─────────────────────────────────────────────
  const loadMenu = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const foods = await fetchFoods();
      // Show only available items to customers
      setItems(foods.filter((f) => f.isAvailable !== false));
    } catch (err) {
      setError(apiErrorMessage(err, "Could not load the menu. Please try again."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadMenu(); }, [loadMenu]);

  // ── Item counts per category ─────────────────────────────────────────────────
  const counts = useMemo(() => {
    const c = { __total: items.length };
    items.forEach(({ category }) => {
      c[category] = (c[category] ?? 0) + 1;
    });
    return c;
  }, [items]);

  // ── Filtered + sorted items ──────────────────────────────────────────────────
  const visibleItems = useMemo(() => {
    let list = [...items];

    if (activeCategory !== "all") {
      list = list.filter((i) => i.category === activeCategory);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.tag?.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":  list.sort((a, b) => a.price   - b.price);   break;
      case "price-desc": list.sort((a, b) => b.price   - a.price);   break;
      case "rating":     list.sort((a, b) => b.rating  - a.rating);  break;
      case "popular":    list.sort((a, b) => b.reviews - a.reviews); break;
      default: break;
    }

    return list;
  }, [items, activeCategory, searchQuery, sortBy]);

  // ── Cart handler ─────────────────────────────────────────────────────────────
  const handleAddToCart = useCallback((item) => {
    addToCart(item);
    setCartToast(item.name);
    setTimeout(() => setCartToast(null), 2200);
  }, [addToCart]);

  const activeCatData = menuCategories.find((c) => c.id === activeCategory);

  return (
    <>
      <Head>
        <title>Menu — Bite Cafe</title>
        <meta
          name="description"
          content="Explore Bite Cafe's full menu — handcrafted coffee, fine teas, gourmet burgers, artisan pizzas, and indulgent desserts."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <Navbar />

      <main className="bg-cream-50 min-h-screen">

        {/* ── Hero banner ── */}
        <section className="relative bg-hero-gradient overflow-hidden pt-32 pb-16 px-6 md:px-12 lg:px-24">
          <div className="absolute top-0 right-0 w-96 h-96 bg-coffee-100/30 rounded-full
                          blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-cream-300/40 rounded-full
                          blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #3B2416 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative max-w-7xl mx-auto text-center">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 mb-5">
              <a
                href="/"
                className="font-poppins text-xs font-semibold text-coffee-200
                           hover:text-coffee-400 transition-colors duration-200 uppercase tracking-widest"
              >
                Home
              </a>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-3 h-3 text-coffee-100">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-poppins text-xs font-semibold text-mocha uppercase tracking-widest">
                Menu
              </span>
            </div>

            <p className="section-tag mb-3">What We Serve</p>
            <h1 className="font-playfair font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-coffee-500
                           leading-tight mb-4">
              Our Full <span className="text-gradient italic">Menu</span>
            </h1>
            <p className="font-poppins text-coffee-200 text-lg leading-relaxed max-w-xl mx-auto">
              From the first espresso of the morning to the last dessert of the evening —
              everything made fresh, with love.
            </p>

            {/* Category quick-jump chips */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {menuCategories.filter((c) => c.id !== "all").map(({ id, label, emoji }) => (
                <button
                  key={id}
                  onClick={() => setActiveCategory(id)}
                  className="flex items-center gap-1.5 bg-white/70 backdrop-blur-sm border
                             border-cream-200 text-coffee-400 font-poppins text-xs font-semibold
                             px-3.5 py-2 rounded-full hover:bg-coffee-400 hover:text-cream-50
                             hover:border-coffee-400 transition-all duration-200 shadow-sm"
                >
                  <span>{emoji}</span>
                  <span>{label}</span>
                  <span className="bg-cream-200/60 text-coffee-300 text-[10px] font-bold
                                   px-1.5 py-0.5 rounded-full">
                    {counts[id] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Sticky toolbar ── */}
        <section className="sticky top-[64px] z-30 bg-white/95 backdrop-blur-md
                            border-b border-cream-200 shadow-sm shadow-coffee-400/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-4">

            {/* Category pills row */}
            <div className="overflow-x-auto pb-1 -mx-1 px-1">
              <CategoryFilter
                categories={menuCategories}
                active={activeCategory}
                onChange={(id) => { setActiveCategory(id); setSearchQuery(""); }}
                counts={counts}
              />
            </div>

            {/* Search + Sort row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-3">

              {/* Search */}
              <div className="relative flex-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4
                                text-coffee-200 pointer-events-none">
                  <circle cx="11" cy="11" r="8" strokeLinecap="round" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search menu items…"
                  className="w-full pl-11 pr-10 py-2.5 bg-cream-50 border border-cream-200
                             rounded-full font-poppins text-sm text-coffee-500
                             placeholder:text-coffee-100 outline-none
                             focus:border-coffee-300 focus:ring-2 focus:ring-coffee-100
                             transition-all duration-200"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-coffee-200
                               hover:text-coffee-400 transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                         strokeWidth="2.5" className="w-4 h-4">
                      <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Sort */}
              <div className="relative shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4
                                text-coffee-200 pointer-events-none">
                  <path d="M3 6h18M6 12h12M9 18h6" strokeLinecap="round" />
                </svg>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="pl-10 pr-8 py-2.5 bg-cream-50 border border-cream-200
                             rounded-full font-poppins text-sm text-coffee-400 outline-none
                             cursor-pointer focus:border-coffee-300 focus:ring-2
                             focus:ring-coffee-100 transition-all duration-200 appearance-none
                             min-w-[160px]"
                >
                  {SORT_OPTIONS.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                     className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5
                                text-coffee-200 pointer-events-none">
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* ── Results area ── */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">

          {/* ── Error state ── */}
          {error && !loading && (
            <div className="flex flex-col items-center justify-center py-20 gap-5 text-center">
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-4xl">
                ⚠️
              </div>
              <div>
                <h3 className="font-playfair font-bold text-2xl text-coffee-500 mb-2">
                  Could not load menu
                </h3>
                <p className="font-poppins text-coffee-200 text-sm max-w-xs">{error}</p>
              </div>
              <button onClick={loadMenu} className="btn-primary">
                Try Again
              </button>
            </div>
          )}

          {/* ── Loading skeletons ── */}
          {loading && (
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* ── Loaded content ── */}
          {!loading && !error && (
            <>
              {/* Results meta row */}
              <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
                <div>
                  <h2 className="font-playfair font-bold text-2xl text-coffee-500">
                    {activeCatData?.emoji}{" "}
                    {activeCatData?.id === "all" ? "All Items" : activeCatData?.label}
                  </h2>
                  <p className="font-poppins text-sm text-coffee-200 mt-0.5">
                    {visibleItems.length === 0
                      ? "No items found"
                      : `Showing ${visibleItems.length} item${visibleItems.length !== 1 ? "s" : ""}`}
                    {searchQuery && (
                      <span className="text-mocha font-semibold">
                        {" "}for &ldquo;{searchQuery}&rdquo;
                      </span>
                    )}
                  </p>
                </div>

                {/* Active filter chips */}
                {(searchQuery || activeCategory !== "all") && (
                  <div className="flex items-center gap-2 flex-wrap">
                    {activeCategory !== "all" && (
                      <span className="flex items-center gap-1.5 bg-coffee-400/10 text-coffee-400
                                       text-xs font-poppins font-bold px-3 py-1.5 rounded-full
                                       border border-coffee-100">
                        {activeCatData?.emoji} {activeCatData?.label}
                        <button
                          onClick={() => setActiveCategory("all")}
                          className="hover:text-coffee-500 ml-0.5"
                        >
                          ✕
                        </button>
                      </span>
                    )}
                    {searchQuery && (
                      <span className="flex items-center gap-1.5 bg-mocha/10 text-mocha
                                       text-xs font-poppins font-bold px-3 py-1.5 rounded-full
                                       border border-mocha/20">
                        &ldquo;{searchQuery}&rdquo;
                        <button
                          onClick={() => setSearchQuery("")}
                          className="hover:text-coffee-500 ml-0.5"
                        >
                          ✕
                        </button>
                      </span>
                    )}
                    <button
                      onClick={() => {
                        setActiveCategory("all");
                        setSearchQuery("");
                        setSortBy("default");
                      }}
                      className="font-poppins text-xs font-semibold text-coffee-200
                                 hover:text-coffee-400 transition-colors underline underline-offset-2"
                    >
                      Clear all
                    </button>
                  </div>
                )}
              </div>

              {/* Grid or empty state */}
              {visibleItems.length > 0 ? (
                <>
                  {/* Mobile: horizontal swipe scroller */}
                  <div className="sm:hidden -mx-6 px-6">
                    <ProductScroller items={visibleItems} onAddToCart={handleAddToCart} />
                  </div>

                  {/* Tablet + Desktop: regular grid */}
                  <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {visibleItems.map((item, i) => (
                      <div
                        key={item.id}
                        className="animate-fade-in"
                        style={{ animationDelay: `${Math.min(i * 50, 400)}ms` }}
                      >
                        <MenuCard item={item} onAddToCart={handleAddToCart} />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                /* Empty state */
                <div className="flex flex-col items-center justify-center py-24 gap-5 text-center">
                  <div className="w-24 h-24 bg-cream-100 rounded-full flex items-center
                                  justify-center text-5xl">
                    {items.length === 0 ? "🍽️" : "🔍"}
                  </div>
                  <div>
                    <h3 className="font-playfair font-bold text-2xl text-coffee-500 mb-2">
                      {items.length === 0 ? "Menu coming soon" : "Nothing found"}
                    </h3>
                    <p className="font-poppins text-coffee-200 text-sm max-w-xs">
                      {items.length === 0
                        ? "Our team is preparing the menu. Check back shortly."
                        : "We couldn't find any items matching your search. Try a different keyword or browse all categories."}
                    </p>
                  </div>
                  {items.length > 0 && (
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setActiveCategory("all");
                        setSortBy("default");
                      }}
                      className="btn-primary"
                    >
                      Browse All Items
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </section>

        {/* ── CTA banner ── */}
        <section className="px-6 md:px-12 lg:px-24 pb-20 max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r
                          from-coffee-500 to-coffee-400 px-6 sm:px-10 py-12 sm:py-14 text-center
                          shadow-2xl shadow-coffee-500/20">
            <div
              className="absolute inset-0 opacity-[0.06] pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, #F5EBDD 1.5px, transparent 1.5px)",
                backgroundSize: "22px 22px",
              }}
            />
            <div className="relative">
              <p className="font-poppins text-cream-50/70 text-xs font-semibold
                            tracking-[0.2em] uppercase mb-3">
                Can&apos;t decide?
              </p>
              <h3 className="font-playfair font-bold text-3xl md:text-4xl text-cream-50 mb-4">
                Let Our Baristas Surprise You
              </h3>
              <p className="font-poppins text-cream-50/80 text-base max-w-md mx-auto mb-8">
                Visit us in-store and ask for today&apos;s chef special — something new every day.
              </p>
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 bg-cream-50 text-coffee-500
                           font-poppins font-bold px-8 py-3.5 rounded-full hover:bg-cream-100
                           transition-colors duration-200 shadow-md"
              >
                Find Our Cafe
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="w-4 h-4">
                  <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* ── Cart toast notification ── */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50
                    flex items-center gap-3 bg-coffee-500 text-cream-50
                    px-6 py-3.5 rounded-full shadow-2xl shadow-coffee-500/30
                    font-poppins text-sm font-semibold transition-all duration-300
                    ${cartToast
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-4 pointer-events-none"
                    }`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
             className="w-4 h-4 text-green-400 shrink-0">
          <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>
          <span className="text-cream-200">{cartToast}</span> added to cart
        </span>
        <span className="bg-white/20 text-cream-50 text-xs font-bold px-2 py-0.5 rounded-full">
          {cartCount} item{cartCount !== 1 ? "s" : ""}
        </span>
      </div>
    </>
  );
}
