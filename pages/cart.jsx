import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

// Pickup-only — matches backend TAX_RATE = 0.05 exactly (no delivery charge)
const TAX_RATE = 0.05;

export default function CartPage() {
  const { cartItems, cartTotal, removeFromCart, updateQty, clearCart } = useCart();

  const tax        = Math.round(cartTotal * TAX_RATE);
  const grandTotal = cartTotal + tax;
  const savings    = cartItems.reduce((sum, item) => {
    const orig = item.originalPrice ?? null;
    return orig ? sum + (orig - item.price) * item.qty : sum;
  }, 0);

  return (
    <>
      <Head>
        <title>Your Cart — Bite Cafe</title>
        <meta name="description" content="Review your Bite Cafe cart and proceed to checkout." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <Navbar />

      <main className="bg-cream-100 min-h-screen">

        {/* ════════════════════════════════════════════════════════
            HERO / PAGE HEADER
        ════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden pt-32 pb-10 px-6 md:px-12 lg:px-24
                            bg-coffee-500">
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
               style={{ backgroundImage: "radial-gradient(circle, #F5EBDD 1px, transparent 1px)",
                        backgroundSize: "28px 28px" }} />
          <div className="relative max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-4">
              <Link href="/"
                    className="font-poppins text-xs font-semibold text-cream-200/70
                               hover:text-cream-100 transition-colors uppercase tracking-widest">
                Home
              </Link>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-3 h-3 text-cream-200/40">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-poppins text-xs font-semibold text-caramel uppercase tracking-widest">
                Cart
              </span>
            </div>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <h1 className="font-playfair font-bold text-4xl md:text-5xl text-cream-100">
                  Your <span className="italic text-caramel">Cart</span>
                </h1>
                <p className="font-poppins text-cream-200/70 text-sm mt-1">
                  {cartItems.length === 0
                    ? "Your cart is empty"
                    : `${cartItems.reduce((s, i) => s + i.qty, 0)} item${
                        cartItems.reduce((s, i) => s + i.qty, 0) !== 1 ? "s" : ""
                      } in your cart`}
                </p>
              </div>
              {cartItems.length > 0 && (
                <button onClick={clearCart}
                        className="font-poppins text-sm font-semibold text-cream-200/60
                                   hover:text-red-300 transition-colors duration-200
                                   flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                       className="w-4 h-4">
                    <polyline points="3 6 5 6 21 6" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"
                          strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Clear Cart
                </button>
              )}
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">

          {cartItems.length === 0 ? (
            /* ════════════ EMPTY CART ════════════ */
            <div className="flex flex-col items-center justify-center py-24 gap-6 text-center">
              <div className="w-28 h-28 bg-white rounded-full border-2 border-cream-200
                              flex items-center justify-center shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                     className="w-14 h-14 text-coffee-200">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
                        strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round"/>
                  <path d="M16 10a4 4 0 01-8 0" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h2 className="font-playfair font-bold text-3xl text-coffee-500 mb-3">
                  Your cart is empty
                </h2>
                <p className="font-poppins text-coffee-200 text-base leading-relaxed max-w-sm">
                  Looks like you haven&apos;t added anything yet. Browse our menu and find
                  something delicious!
                </p>
              </div>
              <Link href="/menu" className="btn-primary mt-2">
                Browse Menu
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="w-4 h-4">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          ) : (
            /* ════════════ CART WITH ITEMS ════════════ */
            <div className="grid lg:grid-cols-3 gap-8 items-start">

              {/* ── Cart items list (left / 2 cols) ── */}
              <div className="lg:col-span-2 flex flex-col gap-4">

                {/* Pickup notice */}
                <div className="bg-white rounded-2xl p-5 border border-cream-200 shadow-sm
                                flex items-start gap-3">
                  <span className="text-2xl shrink-0">🏪</span>
                  <div>
                    <p className="font-poppins text-sm font-bold text-coffee-500">
                      Pickup Order — Bite Cafe, 12A Connaught Place
                    </p>
                    <p className="font-poppins text-xs text-coffee-200 mt-0.5">
                      Orders are pickup-only. Your food will be ready 15–30 minutes
                      after payment at the cafe counter.
                    </p>
                  </div>
                </div>

                {/* Items */}
                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onIncrease={() => updateQty(item.id, +1)}
                    onDecrease={() => updateQty(item.id, -1)}
                    onRemove={()   => removeFromCart(item.id)}
                  />
                ))}

                {/* Continue shopping */}
                <div className="pt-2">
                  <Link href="/menu"
                        className="inline-flex items-center gap-2 font-poppins font-semibold
                                   text-sm text-caramel hover:text-coffee-500
                                   transition-colors duration-200">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                         className="w-4 h-4">
                      <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Continue Shopping
                  </Link>
                </div>
              </div>

              {/* ── Order summary (right / 1 col) ── */}
              <div className="lg:col-span-1 flex flex-col gap-4 lg:sticky lg:top-28">

                <div className="bg-white rounded-2xl border border-cream-200 shadow-sm
                                overflow-hidden">
                  {/* Header */}
                  <div className="bg-coffee-500 px-6 py-4">
                    <h2 className="font-playfair font-bold text-xl text-cream-100">
                      Order Summary
                    </h2>
                  </div>

                  <div className="px-6 py-5 flex flex-col gap-4">
                    {/* Line items */}
                    <div className="flex flex-col gap-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-poppins text-coffee-200">
                          Subtotal ({cartItems.reduce((s, i) => s + i.qty, 0)} items)
                        </span>
                        <span className="font-poppins font-semibold text-coffee-500">
                          ₹{cartTotal}
                        </span>
                      </div>

                      {savings > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span className="font-poppins">Savings</span>
                          <span className="font-poppins font-semibold">−₹{savings}</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span className="font-poppins text-coffee-200">Taxes (5%)</span>
                        <span className="font-poppins font-semibold text-coffee-500">
                          ₹{tax}
                        </span>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-cream-200" />

                    {/* Grand total */}
                    <div className="flex justify-between items-center">
                      <span className="font-playfair font-bold text-lg text-coffee-500">
                        Total
                      </span>
                      <span className="font-playfair font-bold text-2xl text-coffee-500">
                        ₹{grandTotal}
                      </span>
                    </div>

                    {/* Pickup note */}
                    {cartTotal > 0 && (
                      <div className="flex items-center gap-2 bg-cream-50 border border-cream-200
                                      rounded-xl px-4 py-3">
                        <span className="text-sm">🏪</span>
                        <p className="font-poppins text-xs text-coffee-300 font-medium">
                          Pickup only — ready in 15–30 minutes after payment.
                        </p>
                      </div>
                    )}

                    {/* Checkout button */}
                    <Link
                      href="/checkout"
                      className="w-full bg-coffee-500 hover:bg-caramel text-cream-100
                                 font-poppins font-bold py-4 rounded-xl transition-all
                                 duration-300 hover:shadow-lg hover:shadow-coffee-500/30
                                 hover:-translate-y-0.5 active:translate-y-0 text-base
                                 flex items-center justify-center gap-2"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                           className="w-5 h-5">
                        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"
                              strokeLinecap="round" strokeLinejoin="round"/>
                        <rect x="9" y="3" width="6" height="4" rx="1" strokeLinecap="round"/>
                        <path d="M9 12h6M9 16h4" strokeLinecap="round"/>
                      </svg>
                      Proceed to Checkout
                    </Link>

                    <p className="font-poppins text-xs text-coffee-100 text-center">
                      🔒 Secure checkout · Pay online with Razorpay
                    </p>
                  </div>
                </div>

                {/* Promo code box */}
                <div className="bg-white rounded-2xl border border-cream-200 shadow-sm p-5">
                  <p className="font-poppins text-sm font-semibold text-coffee-400 mb-3">
                    Have a promo code?
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="flex-1 bg-cream-100 border border-cream-200 rounded-xl
                                 px-4 py-2.5 font-poppins text-sm text-coffee-500
                                 placeholder:text-coffee-100 outline-none
                                 focus:border-caramel focus:ring-2 focus:ring-caramel/20
                                 transition-all duration-200"
                    />
                    <button
                      className="bg-coffee-500 text-cream-100 font-poppins font-semibold
                                 text-sm px-5 py-2.5 rounded-xl hover:bg-caramel
                                 transition-colors duration-200 shrink-0">
                      Apply
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

// ── Cart Item Card ─────────────────────────────────────────────────────────────
function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-cream-200 shadow-sm
                    hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <div className="flex gap-4 p-4 sm:p-5">

        {/* Product image */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden
                        bg-cream-100 shrink-0 border border-cream-200">
          {imgErr || !item.image ? (
            <div className="w-full h-full flex items-center justify-center text-3xl">
              {categoryEmoji(item.category)}
            </div>
          ) : (
            <Image
              src={item.image} alt={item.name} fill
              sizes="(max-width: 640px) 96px, 112px"
              className="object-cover"
              onError={() => setImgErr(true)}
              unoptimized
            />
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col flex-1 min-w-0 gap-2">
          {/* Name + remove */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-poppins text-[11px] font-semibold text-caramel
                               uppercase tracking-widest">{item.category}</span>
              <h3 className="font-playfair font-bold text-base text-coffee-500 leading-snug mt-0.5 line-clamp-2">
                {item.name}
              </h3>
            </div>
            <button onClick={onRemove} aria-label="Remove item"
                    className="w-7 h-7 rounded-full flex items-center justify-center
                               text-coffee-100 hover:bg-red-50 hover:text-red-500
                               transition-all duration-200 shrink-0 mt-0.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                   className="w-4 h-4">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* Price row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-playfair font-bold text-lg text-coffee-500">
              ₹{item.price * item.qty}
            </span>
            {item.qty > 1 && (
              <span className="font-poppins text-xs text-coffee-200">
                (₹{item.price} each)
              </span>
            )}
            {item.originalPrice && (
              <span className="font-poppins text-xs text-coffee-100 line-through">
                ₹{item.originalPrice}
              </span>
            )}
          </div>

          {/* Qty controls */}
          <div className="flex items-center gap-3 mt-auto">
            <div className="flex items-center border border-cream-200 rounded-full
                            overflow-hidden bg-cream-100">
              <button onClick={onDecrease}
                      className="w-8 h-8 flex items-center justify-center text-coffee-400
                                 hover:bg-coffee-500 hover:text-cream-100 transition-all duration-200"
                      aria-label="Decrease quantity">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                     className="w-3.5 h-3.5">
                  <path d="M5 12h14" strokeLinecap="round"/>
                </svg>
              </button>
              <span className="w-10 text-center font-poppins font-bold text-sm text-coffee-500">
                {item.qty}
              </span>
              <button onClick={onIncrease}
                      className="w-8 h-8 flex items-center justify-center text-coffee-400
                                 hover:bg-coffee-500 hover:text-cream-100 transition-all duration-200"
                      aria-label="Increase quantity">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                     className="w-3.5 h-3.5">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <span className="font-poppins text-xs text-coffee-200">
              Qty: {item.qty}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function categoryEmoji(category) {
  const map = { coffee:"☕", tea:"🍵", burgers:"🍔", pizza:"🍕", desserts:"🍰" };
  return map[category] ?? "🍽️";
}
