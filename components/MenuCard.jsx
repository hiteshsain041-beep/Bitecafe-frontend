import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 24 24"
          fill={star <= Math.floor(rating) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          className={`w-3.5 h-3.5 ${
            star <= Math.floor(rating) ? "text-amber-400" : "text-coffee-100"
          }`}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function MenuCard({ item, onAddToCart }) {
  const [added,  setAdded]  = useState(false);
  const [liked,  setLiked]  = useState(false);
  const [imgErr, setImgErr] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    onAddToCart?.(item);   // parent handles cart — single call, no duplicate
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="product-card group flex flex-col h-full">

      {/* ── Image ── */}
      <div className="relative h-52 overflow-hidden bg-cream-100 shrink-0">
        {imgErr || !item.image ? (
          /* Fallback placeholder when image fails */
          <div className="w-full h-full flex flex-col items-center justify-center gap-2
                          bg-gradient-to-br from-cream-100 to-cream-200">
            <span className="text-5xl">{categoryEmoji(item.category)}</span>
            <span className="font-poppins text-xs text-coffee-200 font-semibold uppercase tracking-widest">
              {item.category}
            </span>
          </div>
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

        {/* Tag badge */}
        {item.tag && (
          <span className="absolute top-3 left-3 bg-coffee-400 text-cream-50
                           text-[11px] font-poppins font-bold tracking-wide
                           px-3 py-1 rounded-full shadow-md z-10">
            {item.tag}
          </span>
        )}

        {/* Wishlist button */}
        <button
          onClick={() => setLiked(!liked)}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm
                     rounded-full flex items-center justify-center shadow-md z-10
                     hover:scale-110 transition-transform duration-200"
        >
          <svg
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            fill={liked ? "#ef4444" : "none"}
            className={`w-4 h-4 transition-colors duration-200 ${
              liked ? "text-red-500" : "text-coffee-300"
            }`}
          >
            <path
              d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-coffee-500/0 group-hover:bg-coffee-500/8
                        transition-colors duration-300 pointer-events-none" />
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 p-5 gap-3">

        {/* Rating row */}
        <div className="flex items-center gap-2">
          <StarRating rating={item.rating} />
          <span className="font-poppins text-xs font-semibold text-coffee-300">
            {item.rating}
          </span>
          <span className="font-poppins text-xs text-coffee-100">
            ({item.reviews})
          </span>
        </div>

        {/* Name + description */}
        <div className="flex-1">
          <Link href={`/food/${item.id}`}
                className="font-playfair font-bold text-lg text-coffee-500 leading-snug
                           group-hover:text-mocha transition-colors duration-200
                           hover:underline underline-offset-4">
            {item.name}
          </Link>
          <p className="font-poppins text-coffee-200 text-sm leading-relaxed mt-1 line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-1 mt-auto">
          <span className="font-playfair font-bold text-2xl text-coffee-500">
            ₹{item.price}
          </span>

          <button
            onClick={handleAdd}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-poppins
                        font-semibold text-sm transition-all duration-300
                        ${added
                          ? "bg-green-500 text-white scale-95"
                          : "bg-coffee-400 text-cream-50 hover:bg-coffee-500 hover:shadow-md hover:shadow-coffee-400/30 hover:-translate-y-0.5 active:translate-y-0"
                        }`}
          >
            {added ? (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     strokeWidth="2.5" className="w-4 h-4">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Added!
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     strokeWidth="2.5" className="w-4 h-4">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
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

// Helper: returns a relevant emoji for the image fallback
function categoryEmoji(category) {
  const map = {
    coffee:   "☕",
    tea:      "🍵",
    burgers:  "🍔",
    pizza:    "🍕",
    desserts: "🍰",
  };
  return map[category] ?? "🍽️";
}
