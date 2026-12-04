import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { fetchFoods, apiErrorMessage } from "@/lib/api";
import { useCart } from "@/context/CartContext";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 24 24"
          className={`w-3.5 h-3.5 ${
            star <= Math.floor(rating) ? "text-amber-400" : "text-coffee-100"
          }`}
          fill="currentColor"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function BestSellingCard({ item, index, isFeature }) {
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  if (isFeature) {
    /* ── Large feature card (first item) ── */
    return (
      <div className="product-card group relative lg:row-span-2 flex flex-col h-full">
        {/* Image — taller on feature card */}
        <div className="relative h-72 lg:h-80 overflow-hidden bg-cream-100 shrink-0">
          {imgErr || !item.image ? (
            <div className="w-full h-full flex items-center justify-center text-7xl">🍽️</div>
          ) : (
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              onError={() => setImgErr(true)}
              unoptimized
            />
          )}
          {/* Badge */}
          <span className="absolute top-4 left-4 bg-gradient-to-r from-coffee-400 to-mocha
                           text-cream-50 text-xs font-poppins font-bold tracking-wider
                           px-3.5 py-1.5 rounded-full shadow-lg">
            {item.badge}
          </span>
          {/* Wishlist */}
          <button
            onClick={() => setLiked(!liked)}
            className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm
                       rounded-full flex items-center justify-center shadow-md
                       hover:scale-110 transition-transform duration-200"
          >
            <svg viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"
                 fill={liked ? "#ef4444" : "none"}
                 className={`w-4 h-4 ${liked ? "text-red-500" : "text-coffee-300"}`}>
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                    strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-3 flex-1">
          <div className="flex items-center gap-2">
            <StarRating rating={item.rating} />
            <span className="font-poppins text-xs font-semibold text-coffee-300">{item.rating}</span>
            <span className="font-poppins text-xs text-coffee-100">({item.reviews} reviews)</span>
          </div>

          <div>
            <h3 className="font-playfair font-bold text-2xl text-coffee-500
                           group-hover:text-mocha transition-colors duration-200">
              {item.name}
            </h3>
            <p className="font-poppins text-coffee-200 text-sm leading-relaxed mt-2">
              {item.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-auto pt-2">
            <span className="font-playfair font-bold text-3xl text-coffee-500">
              ₹{item.price}
            </span>
            <button
              onClick={handleAdd}
              className={`flex items-center gap-2 px-5 py-3 rounded-full font-poppins font-semibold
                          text-sm transition-all duration-300
                          ${added
                            ? "bg-green-500 text-white scale-95"
                            : "bg-coffee-400 text-cream-50 hover:bg-coffee-500 hover:shadow-lg hover:shadow-coffee-400/30 hover:-translate-y-0.5"
                          }`}
            >
              {added ? (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Added!
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Standard horizontal card ── */
  return (
    <div
      className="product-card group flex flex-col sm:flex-row overflow-hidden min-h-[144px]"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Thumbnail */}
      <div className="relative w-full h-40 sm:w-36 sm:h-auto shrink-0 overflow-hidden bg-cream-100">
        {imgErr || !item.image ? (
          <div className="w-full h-full flex items-center justify-center text-4xl">🍽️</div>
        ) : (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, 144px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setImgErr(true)}
            unoptimized
          />
        )}
        <span className="absolute top-2 left-2 bg-coffee-400/90 text-cream-50
                         text-[10px] font-poppins font-bold px-2 py-0.5 rounded-full">
          {item.badge}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between p-4 flex-1 min-w-0">
        <div>
          <h4 className="font-playfair font-bold text-base text-coffee-500
                         group-hover:text-mocha transition-colors duration-200 leading-tight">
            {item.name}
          </h4>
          <p className="font-poppins text-coffee-200 text-xs leading-relaxed mt-1 line-clamp-2">
            {item.description}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-playfair font-bold text-lg text-coffee-500">
            ₹{item.price}
          </span>
          <button
            onClick={handleAdd}
            className={`w-8 h-8 rounded-full flex items-center justify-center
                        transition-all duration-300 shrink-0
                        ${added
                          ? "bg-green-500 text-white scale-95"
                          : "bg-coffee-400 text-cream-50 hover:bg-coffee-500 hover:shadow-md hover:-translate-y-0.5"
                        }`}
            aria-label={added ? "Added" : "Add to cart"}
          >
            {added ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3.5 h-3.5">
                <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3.5 h-3.5">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BestSelling() {
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const foods = await fetchFoods();
      // Featured = highest rated, available items
      const top = foods
        .filter((f) => f.isAvailable)
        .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
        .slice(0, 5)
        .map((f) => ({
          ...f,
          badge: f.tag || (f.rating >= 4.8 ? "⭐ Top Rated" : "🔥 Popular"),
        }));
      setBestSellers(top);
    } catch (err) {
      setError(apiErrorMessage(err, "Could not load our best sellers."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const [feature, ...rest] = bestSellers;

  return (
    <section className="section-padding bg-cream-50">
      <div className="max-w-7xl mx-auto">

        {/* ── Section header ── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="section-tag mb-3">Top Picks</p>
            <h2 className="section-title">
              Best Selling <span className="text-gradient italic">Products</span>
            </h2>
          </div>
          <p className="section-subtitle md:text-right">
            Curated by our baristas — the drinks our regulars keep coming back for.
          </p>
        </div>

        {/* ── Loading skeletons ── */}
        {loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="product-card animate-pulse h-96" />
            <div className="flex flex-col gap-5">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="product-card animate-pulse min-h-[144px]" />
              ))}
            </div>
          </div>
        )}

        {/* ── Error state ── */}
        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
            <span className="text-4xl">⚠️</span>
            <p className="font-poppins text-coffee-200 text-sm max-w-xs">{error}</p>
            <button onClick={load} className="btn-outline">Try Again</button>
          </div>
        )}

        {/* ── Empty state ── */}
        {!loading && !error && bestSellers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
            <span className="text-5xl">🍽️</span>
            <p className="font-poppins text-coffee-200 text-sm max-w-xs">
              Our best sellers list is being refreshed. Visit the full menu meanwhile!
            </p>
            <a href="/menu" className="btn-outline">Browse Menu</a>
          </div>
        )}

        {/* ── Asymmetric grid ── */}
        {!loading && !error && bestSellers.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Feature card — left column */}
          {feature && <BestSellingCard item={feature} index={0} isFeature />}

          {/* Stack of horizontal cards — right column */}
          <div className="flex flex-col gap-5">
            {rest.map((item, i) => (
              <BestSellingCard key={item.id} item={item} index={i + 1} isFeature={false} />
            ))}

            {/* Promo strip */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r
                            from-coffee-500 to-coffee-400 p-6 flex flex-col sm:flex-row
                            items-start sm:items-center justify-between gap-4
                            shadow-xl shadow-coffee-500/20">
              {/* Background pattern */}
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #F5EBDD 1.5px, transparent 1.5px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <div className="relative">
                <p className="font-poppins text-cream-50/80 text-xs font-semibold tracking-widest uppercase mb-1">
                  Limited Offer
                </p>
                <h4 className="font-playfair font-bold text-cream-50 text-xl">
                  Get 20% off your<br />first order today
                </h4>
              </div>
              <a
                href="#contact"
                className="relative shrink-0 bg-cream-50 text-coffee-500 font-poppins font-bold
                           text-sm px-5 py-3 rounded-full hover:bg-cream-100
                           transition-colors duration-200 whitespace-nowrap shadow-md"
              >
                Claim Now
              </a>
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
