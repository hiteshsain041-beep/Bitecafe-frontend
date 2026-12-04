import { useState } from "react";
import Image from "next/image";
import { reviews } from "@/data/reviews";

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          fill={i < count ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          className={`w-4 h-4 ${i < count ? "text-amber-400" : "text-coffee-100"}`}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review, isActive }) {
  return (
    <div
      className={`relative bg-white rounded-3xl p-7 flex flex-col gap-5 border
                  transition-all duration-500 cursor-default h-full
                  ${isActive
                    ? "border-coffee-200 shadow-2xl shadow-coffee-400/15 scale-[1.02]"
                    : "border-cream-200 shadow-sm hover:shadow-md hover:border-coffee-100"
                  }`}
    >
      {/* Quote mark */}
      <div className="absolute top-6 right-7 font-playfair text-7xl text-cream-200
                      leading-none select-none pointer-events-none">
        "
      </div>

      {/* Stars + date */}
      <div className="flex items-center justify-between">
        <Stars count={review.rating} />
        <span className="font-poppins text-xs text-coffee-100 font-semibold">{review.date}</span>
      </div>

      {/* Review text */}
      <p className="font-poppins text-coffee-300 text-sm leading-relaxed flex-1 relative z-10">
        "{review.text}"
      </p>

      {/* Reviewer */}
      <div className="flex items-center gap-3 pt-3 border-t border-cream-200">
        <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0
                        ring-2 ring-coffee-100">
          <Image
            src={review.avatar}
            alt={review.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-playfair font-bold text-coffee-500 text-base leading-tight">
            {review.name}
          </p>
          <p className="font-poppins text-xs text-mocha font-semibold mt-0.5">{review.role}</p>
        </div>
        {/* Verified badge */}
        <div className="ml-auto flex items-center gap-1 bg-green-50 text-green-600
                        text-[10px] font-poppins font-bold px-2.5 py-1 rounded-full">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Verified
        </div>
      </div>
    </div>
  );
}

export default function CustomerReviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section-padding bg-cream-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-coffee-100/20 rounded-full
                      blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cream-300/30 rounded-full
                      blur-3xl pointer-events-none -translate-x-1/2 translate-y-1/3" />

      <div className="max-w-7xl mx-auto relative">

        {/* ── Header ── */}
        <div className="text-center mb-14">
          <p className="section-tag mb-3">Testimonials</p>
          <h2 className="section-title mb-4">
            What Our <span className="text-gradient italic">Guests Say</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Real words from real coffee lovers who've made Bite Cafe part of their daily routine.
          </p>
        </div>

        {/* ── Summary strip ── */}
        <div className="flex flex-wrap justify-center gap-10 mb-14">
          {[
            { value: "4.9 / 5", label: "Average Rating", icon: "⭐" },
            { value: "2,400+", label: "Happy Customers", icon: "☕" },
            { value: "98%",    label: "Would Recommend", icon: "💬" },
          ].map(({ value, label, icon }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-3xl">{icon}</span>
              <span className="font-playfair font-bold text-3xl text-coffee-500">{value}</span>
              <span className="font-poppins text-xs text-coffee-200 font-semibold uppercase tracking-widest">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Review cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {reviews.map((review, i) => (
            <div
              key={review.id}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(0)}
            >
              <ReviewCard review={review} isActive={i === activeIndex} />
            </div>
          ))}
        </div>

        {/* ── CTA strip ── */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="font-poppins text-coffee-200 text-sm">
            Join thousands of coffee lovers — come visit us today.
          </p>
          <a href="#contact" className="btn-primary">
            Find Our Cafe
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
