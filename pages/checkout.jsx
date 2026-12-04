import { useState, useEffect, useRef } from "react";
import Head  from "next/head";
import Image from "next/image";
import Link  from "next/link";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { createPaymentOrder, verifyPayment, apiErrorMessage } from "@/lib/api";

const TAX_RATE = 0.05;

const EMPTY = { customerName: "", email: "", phone: "", notes: "" };

const inputCls = (err) =>
  `w-full bg-white border rounded-xl px-4 py-3 font-poppins text-sm text-coffee-500
   placeholder:text-gray-300 outline-none transition-all duration-200
   focus:ring-2 focus:ring-caramel/30 focus:border-caramel
   ${err ? "border-red-300 bg-red-50/40" : "border-gray-200"}`;

export default function CheckoutPage() {
  const router  = useRouter();
  const { cartItems, cartTotal, clearCart } = useCart();

  const [form,       setForm]       = useState(EMPTY);
  const [errors,     setErrors]     = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError,   setApiError]   = useState("");
  const [razorpayReady, setRazorpayReady] = useState(false);

  // Prevent duplicate payment submissions
  const paymentInProgress = useRef(false);

  // ── Load Razorpay script once ──────────────────────────────────────────────
  useEffect(() => {
    if (window.Razorpay) { setRazorpayReady(true); return; }
    const script = document.createElement("script");
    script.src   = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setRazorpayReady(true);
    document.body.appendChild(script);
  }, []);

  // ── Redirect to cart if cart is empty ──────────────────────────────────────
  useEffect(() => {
    if (cartItems.length === 0) router.replace("/cart");
  }, [cartItems, router]);

  // ── Computed totals (must match backend) ───────────────────────────────────
  const tax        = Math.round(cartTotal * TAX_RATE);
  const grandTotal = cartTotal + tax;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
    if (apiError)     setApiError("");
  };

  // ── Client-side validation ─────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.customerName.trim())                                       e.customerName = "Full name is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))         e.email        = "Valid email is required.";
    if (!form.phone.trim() || !/^\+?[\d\s\-().]{7,15}$/.test(form.phone)) e.phone      = "Valid phone number is required.";
    return e;
  };

  // ── Handle form submit → create payment order → open Razorpay ─────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (paymentInProgress.current) return;   // prevent duplicate click

    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (!razorpayReady) { setApiError("Payment gateway is loading. Please wait a moment."); return; }

    setSubmitting(true);
    setApiError("");
    paymentInProgress.current = true;

    try {
      // ── Step 1: Create payment order on backend ───────────────────────────
      const data = await createPaymentOrder({
        customerName: form.customerName,
        email:        form.email,
        phone:        form.phone,
        notes:        form.notes,
        items:        cartItems.map((item) => ({ foodId: item.id, qty: item.qty })),
      });
      if (!data?.success) {
        if (data?.errors) setErrors(data.errors);
        throw new Error(data?.message || "Failed to initiate payment. Please try again.");
      }

      const { orderId, razorpayOrderId, amount, keyId, orderNumber } = data.data;

      // ── Step 2: Open Razorpay modal ───────────────────────────────────────
      const rzOptions = {
        key:         keyId,
        amount,
        currency:    "INR",
        name:        "Bite Cafe",
        description: `Order ${orderNumber}`,
        order_id:    razorpayOrderId,
        prefill: {
          name:    form.customerName,
          email:   form.email,
          contact: form.phone,
        },
        theme: { color: "#3B2416" },

        // ── Handler: called by Razorpay after SUCCESSFUL payment ─────────────
        handler: async (rzResponse) => {
          try {
            // ── Step 3: Verify signature on backend ─────────────────────────
            const verifyData = await verifyPayment({
              orderId,
              razorpayOrderId:   rzResponse.razorpay_order_id,
              razorpayPaymentId: rzResponse.razorpay_payment_id,
              razorpaySignature: rzResponse.razorpay_signature,
            });
            if (!verifyData?.success) {
              throw new Error(verifyData?.message || "Payment verification failed.");
            }

            // ── Step 4: Clear cart only after verified ──────────────────────
            clearCart();
            router.replace(
              `/order-success?orderId=${orderId}&orderNumber=${verifyData.data.orderNumber}`
            );
          } catch (err) {
            setApiError(err.message);
            paymentInProgress.current = false;
            setSubmitting(false);
          }
        },

        modal: {
          ondismiss: () => {
            // User closed modal without paying — allow retry
            paymentInProgress.current = false;
            setSubmitting(false);
            setApiError("Payment was cancelled. You can try again.");
          },
        },
      };

      const rzInstance = new window.Razorpay(rzOptions);
      rzInstance.on("payment.failed", (response) => {
        paymentInProgress.current = false;
        setSubmitting(false);
        setApiError(`Payment failed: ${response.error.description}. Please try again.`);
      });
      rzInstance.open();

    } catch (err) {
      const e = err?.response?.data;   // axios error body (backend validation)
      if (e?.errors) setErrors(e.errors);
      setApiError(e?.message || err.message || "Failed to initiate payment.");
      paymentInProgress.current = false;
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0) return null;  // prevent flash before redirect

  return (
    <>
      <Head>
        <title>Checkout — Bite Cafe</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <Navbar />

      <main className="bg-cream-100 min-h-screen">

        {/* Page hero */}
        <section className="relative overflow-hidden pt-32 pb-10 px-6 md:px-12 lg:px-24
                            bg-coffee-500">
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
               style={{ backgroundImage: "radial-gradient(circle, #F5EBDD 1px, transparent 1px)",
                        backgroundSize: "28px 28px" }} />
          <div className="relative max-w-7xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/cart"
                    className="font-poppins text-xs font-semibold text-cream-200/70
                               hover:text-cream-100 transition-colors uppercase tracking-widest">
                Cart
              </Link>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-3 h-3 text-cream-200/40">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-poppins text-xs font-semibold text-caramel uppercase tracking-widest">
                Checkout
              </span>
            </div>
            <h1 className="font-playfair font-bold text-4xl md:text-5xl text-cream-100">
              Checkout
            </h1>
            <p className="font-poppins text-cream-100/70 text-sm mt-2">
              🏪 Pickup from Bite Cafe · 12A Connaught Place, New Delhi
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid lg:grid-cols-3 gap-8 items-start">

              {/* ══ Left — customer details ══ */}
              <div className="lg:col-span-2 flex flex-col gap-6">

                {/* API error banner */}
                {apiError && (
                  <div className="flex items-start gap-3 bg-red-50 border border-red-200
                                  rounded-2xl px-5 py-4">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                         className="w-5 h-5 text-red-500 shrink-0 mt-0.5" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="12" y1="8" x2="12" y2="12"/>
                      <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                    <p className="font-poppins text-sm text-red-700 font-medium">{apiError}</p>
                  </div>
                )}

                {/* Pickup info banner */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4
                                flex items-start gap-3">
                  <span className="text-2xl shrink-0">🏪</span>
                  <div>
                    <p className="font-poppins font-bold text-sm text-coffee-500">
                      Pickup Order
                    </p>
                    <p className="font-poppins text-xs text-coffee-400 mt-0.5">
                      Your order will be ready at Bite Cafe in 15–30 minutes after payment.
                      You will collect it from the cafe counter.
                    </p>
                  </div>
                </div>

                {/* Contact details */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h2 className="font-playfair font-bold text-xl text-coffee-500 mb-5">
                    Your Details
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input name="customerName" value={form.customerName}
                             onChange={handleChange} placeholder="Rahul Sharma"
                             className={inputCls(errors.customerName)} />
                      {errors.customerName && (
                        <p className="font-poppins text-xs text-red-500">{errors.customerName}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input name="email" type="email" value={form.email}
                             onChange={handleChange} placeholder="rahul@example.com"
                             className={inputCls(errors.email)} />
                      {errors.email && (
                        <p className="font-poppins text-xs text-red-500">{errors.email}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                        Phone <span className="text-red-400">*</span>
                      </label>
                      <input name="phone" type="tel" value={form.phone}
                             onChange={handleChange} placeholder="+91 98765 43210"
                             className={inputCls(errors.phone)} />
                      {errors.phone && (
                        <p className="font-poppins text-xs text-red-500">{errors.phone}</p>
                      )}
                    </div>

                    {/* Notes */}
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                        Order Notes
                        <span className="ml-1 font-normal normal-case text-gray-400 tracking-normal">
                          (optional)
                        </span>
                      </label>
                      <textarea name="notes" value={form.notes} rows={2}
                                onChange={handleChange}
                                placeholder="Customisations, allergies, special requests…"
                                className={`${inputCls("")} resize-none`} />
                    </div>
                  </div>
                </div>

                {/* Payment info */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h2 className="font-playfair font-bold text-xl text-coffee-500 mb-4">
                    Payment
                  </h2>
                  <div className="flex items-center gap-4 p-4 bg-coffee-500/5 border
                                  border-coffee-500/15 rounded-xl">
                    <div className="w-10 h-10 bg-coffee-500 rounded-full flex items-center
                                    justify-center text-cream-100 font-bold text-xs shrink-0">
                      ₹
                    </div>
                    <div>
                      <p className="font-poppins font-bold text-sm text-coffee-500">
                        Online Payment via Razorpay
                      </p>
                      <p className="font-poppins text-xs text-gray-400 mt-0.5">
                        UPI, Cards, Net Banking, Wallets — all accepted.
                        Your order is confirmed only after successful payment.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* ══ Right — order summary ══ */}
              <div className="lg:col-span-1 flex flex-col gap-5 lg:sticky lg:top-28">

                {/* Items */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="bg-coffee-500 px-5 py-3.5">
                    <h3 className="font-playfair font-bold text-base text-cream-100">
                      Your Order ({cartItems.reduce((s, i) => s + i.qty, 0)} items)
                    </h3>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-3 p-4">
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden
                                        bg-cream-100 shrink-0 border border-cream-200">
                          {item.image ? (
                            <Image src={item.image} alt={item.name} fill
                                   sizes="56px"
                                   className="object-cover" unoptimized />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xl">
                              🍽️
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-poppins font-semibold text-sm text-coffee-500
                                        leading-tight truncate">
                            {item.name}
                          </p>
                          <p className="font-poppins text-xs text-gray-400 mt-0.5">
                            ₹{item.price} × {item.qty}
                          </p>
                        </div>
                        <span className="font-poppins font-bold text-sm text-coffee-500 shrink-0">
                          ₹{item.price * item.qty}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price summary */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex flex-col gap-3 text-sm">
                    <div className="flex justify-between">
                      <span className="font-poppins text-gray-500">Subtotal</span>
                      <span className="font-poppins font-semibold text-coffee-500">₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-poppins text-gray-500">Tax (5%)</span>
                      <span className="font-poppins font-semibold text-coffee-500">₹{tax}</span>
                    </div>
                    <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                      <span className="font-playfair font-bold text-lg text-coffee-500">Total</span>
                      <span className="font-playfair font-bold text-2xl text-coffee-500">
                        ₹{grandTotal}
                      </span>
                    </div>
                  </div>

                  {/* Pay button */}
                  <button type="submit" disabled={submitting || !razorpayReady}
                          className="w-full mt-5 bg-coffee-500 hover:bg-caramel text-cream-100
                                     font-poppins font-bold py-4 rounded-xl transition-all
                                     duration-300 hover:shadow-lg hover:shadow-coffee-500/30
                                     disabled:opacity-60 disabled:cursor-not-allowed
                                     flex items-center justify-center gap-2 text-base">
                    {submitting ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10"
                                  stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Processing…
                      </>
                    ) : !razorpayReady ? (
                      "Loading payment gateway…"
                    ) : (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                             className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                          <line x1="1" y1="10" x2="23" y2="10"/>
                        </svg>
                        Pay ₹{grandTotal}
                      </>
                    )}
                  </button>

                  <p className="font-poppins text-xs text-gray-400 text-center mt-3">
                    🔒 Secured by Razorpay
                  </p>
                </div>

              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}
