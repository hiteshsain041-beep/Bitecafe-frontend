import { useState, useEffect } from "react";
import Image from "next/image";

const stats = [
  { value: "7+",  label: "Years of Craft" },
  { value: "50+", label: "Coffee Blends"  },
  { value: "98%", label: "Happy Customers"},
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger entrance animations after mount
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-hero-gradient overflow-hidden flex items-center"
    >
      {/* ── Decorative background blobs ── */}
      <div
        className="absolute top-[-10%] right-[-8%] w-[520px] h-[520px] rounded-full
                   bg-coffee-100/30 blur-3xl pointer-events-none"
      />
      <div
        className="absolute bottom-[-15%] left-[-10%] w-[480px] h-[480px] rounded-full
                   bg-cream-300/50 blur-3xl pointer-events-none"
      />
      {/* Dot-grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #3B2416 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-24 w-full pt-28 pb-16 lg:pt-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* ── LEFT: Text content ── */}
          <div className="flex flex-col gap-7 order-2 lg:order-1">

            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm
                          border border-coffee-100 rounded-full px-4 py-2 w-fit
                          shadow-sm transition-all duration-700
                          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-poppins text-xs font-semibold tracking-[0.15em] uppercase text-coffee-300">
                Now Open · Mon–Sun 8am–10pm
              </span>
            </div>

            {/* Heading */}
            <div
              className={`transition-all duration-700 delay-150
                ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold
                             text-coffee-500 leading-[1.08] tracking-tight">
                Fresh Coffee,
                <br />
                <span className="italic text-gradient">Happy Moments</span>
              </h1>
            </div>

            {/* Sub-copy */}
            <p
              className={`font-poppins text-coffee-200 text-lg leading-relaxed max-w-md
                          transition-all duration-700 delay-300
                          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              Handcrafted coffee, warm pastries, and a space that feels like home.
              Every cup is a moment worth savouring.
            </p>

            {/* CTA buttons */}
            <div
              className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-[450ms]
                ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <a href="#menu" className="btn-primary text-base">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="w-5 h-5">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"
                        strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="9" y="3" width="6" height="4" rx="1" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 12h6M9 16h4" strokeLinecap="round"/>
                </svg>
                Explore Menu
              </a>
              <a href="#about" className="btn-outline text-base">
                Our Story
              </a>
            </div>

            {/* Stats */}
            <div
              className={`flex flex-wrap items-center gap-6 sm:gap-8 pt-4 transition-all duration-700 delay-500
                ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              {stats.map(({ value, label }, i) => (
                <div key={label} className="flex flex-col items-start">
                  {i > 0 && (
                    <div className="hidden" /> // spacing handled by gap
                  )}
                  <span className="font-playfair font-bold text-3xl text-coffee-500">
                    {value}
                  </span>
                  <span className="font-poppins text-xs font-semibold text-coffee-200 tracking-wide uppercase">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Hero image ── */}
          <div
            className={`relative order-1 lg:order-2 flex justify-center items-center
                        transition-all duration-1000 delay-200
                        ${mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
          >
            {/* Outer glow ring */}
            <div className="absolute w-[min(380px,85vw)] h-[min(380px,85vw)] md:w-[460px] md:h-[460px]
                            rounded-full bg-coffee-100/40 blur-2xl" />

            {/* Spinning dashed ring */}
            <div className="absolute w-[min(370px,83vw)] h-[min(370px,83vw)] md:w-[450px] md:h-[450px]
                            rounded-full border-2 border-dashed border-coffee-100/60
                            animate-spin"
                 style={{ animationDuration: "30s" }} />

            {/* Main image container */}
            <div className="relative w-[min(300px,75vw)] h-[min(300px,75vw)] md:w-[400px] md:h-[400px]
                            rounded-full overflow-hidden border-4 border-white
                            shadow-2xl shadow-coffee-400/25 animate-float">
              <Image
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85"
                alt="Freshly brewed coffee at Bite Cafe"
                fill
                sizes="(max-width: 768px) 75vw, 400px"
                className="object-cover"
                priority
              />
            </div>

            {/* Floating badge: Rating */}
            <div
              className={`absolute top-6 left-4 md:left-0 glass-card border border-cream-200
                          rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3
                          transition-all duration-700 delay-700
                          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
            >
              <div className="w-10 h-10 bg-coffee-400 rounded-xl flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-cream-100">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <div>
                <p className="font-playfair font-bold text-coffee-500 text-lg leading-none">4.9</p>
                <p className="font-poppins text-[11px] text-coffee-200 font-semibold mt-0.5">Top Rated Cafe</p>
              </div>
            </div>

            {/* Floating badge: Orders */}
            <div
              className={`absolute bottom-10 right-0 md:-right-4 glass-card border border-cream-200
                          rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3
                          transition-all duration-700 delay-[800ms]
                          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <div className="w-10 h-10 bg-cream-300 rounded-xl flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="w-5 h-5 text-coffee-500">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="font-playfair font-bold text-coffee-500 text-lg leading-none">2.4k+</p>
                <p className="font-poppins text-[11px] text-coffee-200 font-semibold mt-0.5">Daily Orders</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Scroll indicator ── */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
                      transition-all duration-700 delay-700
                      ${mounted ? "opacity-100" : "opacity-0"}`}
        >
          <span className="font-poppins text-[11px] font-semibold tracking-[0.2em] text-coffee-200 uppercase">
            Scroll
          </span>
          <div className="w-5 h-8 border-2 border-coffee-200 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-coffee-200 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
