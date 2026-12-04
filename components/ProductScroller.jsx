import { useRef, useState, useEffect, useCallback } from "react";
import MenuCard from "@/components/MenuCard";

/**
 * ProductScroller
 * ──────────────────────────────────────────────────────────────────────────────
 * Props:
 *  items       — array of product objects (same shape as menuItems / popularCoffees)
 *  onAddToCart — optional callback forwarded to each MenuCard (e.g. for a toast)
 *
 * Card widths (CSS custom properties via inline style):
 *  Mobile  (<640px)  : ~85vw  → ~1.2 cards visible
 *  Tablet  (640–1023): 46vw   → ~2 cards visible
 *  Desktop (≥1024px) : 25%    → 4 cards visible (with gap)
 */
export default function ProductScroller({ items = [], onAddToCart }) {
  const trackRef  = useRef(null);
  const [canLeft,  setCanLeft]  = useState(false);
  const [canRight, setCanRight] = useState(false);

  // ── Update arrow visibility ──────────────────────────────────────────────
  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    // Also re-check on window resize
    window.addEventListener("resize", updateArrows, { passive: true });
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows, items]);

  // ── Scroll by one "card width" ───────────────────────────────────────────
  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    // Read the actual rendered width of the first child as scroll step
    const card = el.querySelector("[data-scroll-card]");
    const step = card ? card.offsetWidth + 24 : 300; // 24 = gap-6
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  // ── Drag-to-scroll (mouse) ───────────────────────────────────────────────
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const onMouseDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    drag.current = { active: true, startX: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft };
    el.style.cursor = "grabbing";
    el.style.userSelect = "none";
  };

  const onMouseMove = (e) => {
    if (!drag.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const x    = e.pageX - el.offsetLeft;
    const walk = (x - drag.current.startX) * 1.2;
    el.scrollLeft = drag.current.scrollLeft - walk;
  };

  const stopDrag = () => {
    drag.current.active = false;
    if (trackRef.current) {
      trackRef.current.style.cursor = "grab";
      trackRef.current.style.userSelect = "";
    }
  };

  return (
    <div className="relative">

      {/* ── Left arrow ── */}
      <button
        onClick={() => scroll("left")}
        aria-label="Scroll left"
        className={`hidden md:flex absolute left-[-20px] top-1/2 -translate-y-1/2 z-20
                    w-11 h-11 bg-white border border-cream-200 rounded-full shadow-md
                    items-center justify-center text-coffee-400
                    hover:bg-coffee-500 hover:text-cream-100 hover:border-coffee-500
                    transition-all duration-200 hover:shadow-lg
                    ${canLeft ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
             className="w-4 h-4">
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* ── Right arrow ── */}
      <button
        onClick={() => scroll("right")}
        aria-label="Scroll right"
        className={`hidden md:flex absolute right-[-20px] top-1/2 -translate-y-1/2 z-20
                    w-11 h-11 bg-white border border-cream-200 rounded-full shadow-md
                    items-center justify-center text-coffee-400
                    hover:bg-coffee-500 hover:text-cream-100 hover:border-coffee-500
                    transition-all duration-200 hover:shadow-lg
                    ${canRight ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
             className="w-4 h-4">
          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* ── Scroll track ── */}
      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className="flex gap-6 overflow-x-auto pb-3 cursor-grab
                   [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                   scroll-smooth"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            data-scroll-card
            /* ── Responsive card widths ──────────────────────────────────
               Mobile  : 82vw  → shows ~1.2 cards, hinting next one
               Tablet  : 46vw  → shows ~2 cards
               Desktop : calc(25% - 18px) → 4 cards per row (gap=24px,
                         so 4 cards + 3 gaps = 4*(W+24)-24 = container)
            ── */
            className="shrink-0 w-[82vw] sm:w-[46vw] lg:w-[calc(25%-18px)] flex flex-col"
          >
            <MenuCard item={item} onAddToCart={onAddToCart} />
          </div>
        ))}
      </div>

      {/* ── Fade edges (desktop only) ── */}
      <div
        className={`hidden md:block absolute left-0 top-0 bottom-3 w-8
                    bg-gradient-to-r from-white to-transparent pointer-events-none
                    transition-opacity duration-300 z-10
                    ${canLeft ? "opacity-100" : "opacity-0"}`}
      />
      <div
        className={`hidden md:block absolute right-0 top-0 bottom-3 w-8
                    bg-gradient-to-l from-white to-transparent pointer-events-none
                    transition-opacity duration-300 z-10
                    ${canRight ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
