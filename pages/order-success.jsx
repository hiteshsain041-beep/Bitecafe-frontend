import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const STATUS_STEPS = [
  { status: "Confirmed",        label: "Confirmed",         icon: "✅" },
  { status: "Preparing",        label: "Being Prepared",    icon: "👨‍🍳" },
  { status: "Ready for Pickup", label: "Ready for Pickup",  icon: "🛎️" },
  { status: "Picked Up",        label: "Picked Up",         icon: "🎉" },
];

function getStepIndex(status) {
  return STATUS_STEPS.findIndex((s) => s.status === status);
}

export default function OrderSuccessPage() {
  const router = useRouter();
  const { orderId, orderNumber } = router.query;

  const [order,   setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;
    const load = async () => {
      try {
        const res  = await fetch(`${API}/api/orders/${orderId}`);
        const data = await res.json();
        if (res.ok) setOrder(data.data);
      } catch {}
      finally { setLoading(false); }
    };
    load();
  }, [orderId]);

  const currentStep = order ? getStepIndex(order.orderStatus) : -1;

  return (
    <>
      <Head>
        <title>Order Confirmed — Bite Cafe</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <Navbar />

      <main className="bg-cream-100 min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-lg w-full text-center">

          {/* Success icon */}
          <div className="w-24 h-24 bg-green-100 rounded-full border-4 border-green-200
                          flex items-center justify-center mx-auto mb-6">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                 className="w-12 h-12 text-green-500" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>

          <p className="font-poppins text-sm font-semibold tracking-[0.2em] uppercase
                        text-caramel mb-2">
            Payment Successful
          </p>
          <h1 className="font-playfair font-bold text-3xl sm:text-4xl text-coffee-500 mb-3">
            Order Confirmed! 🎉
          </h1>
          <p className="font-poppins text-coffee-200 text-base leading-relaxed mb-6">
            Your payment is received and your order is being prepared. Come pick it up soon!
          </p>

          {/* Order number */}
          {(orderNumber || order?.orderNumber) && (
            <div className="bg-white border border-cream-200 rounded-2xl px-6 py-5 mb-6
                            shadow-sm w-full">
              <p className="font-poppins text-xs text-gray-400 font-semibold
                            uppercase tracking-widest mb-1">
                Your Order Number
              </p>
              <p className="font-playfair font-bold text-3xl text-coffee-500">
                {orderNumber || order?.orderNumber}
              </p>
              <p className="font-poppins text-xs text-gray-400 mt-1">
                Show this at the counter when you collect your order
              </p>
            </div>
          )}

          {/* Order details */}
          {!loading && order && (
            <div className="bg-white border border-cream-200 rounded-2xl p-5 mb-6
                            shadow-sm text-left">
              <div className="flex justify-between text-sm mb-3">
                <span className="font-poppins text-gray-500">Payment</span>
                <span className="font-poppins font-semibold text-green-600">
                  ✓ Paid via Razorpay
                </span>
              </div>
              <div className="flex justify-between text-sm mb-3">
                <span className="font-poppins text-gray-500">Status</span>
                <span className="font-poppins font-semibold text-coffee-500 bg-amber-50
                                 text-amber-700 px-2.5 py-0.5 rounded-full text-xs">
                  {order.orderStatus}
                </span>
              </div>
              <div className="flex justify-between text-sm border-t border-gray-100 pt-3">
                <span className="font-playfair font-bold text-coffee-500">Total Paid</span>
                <span className="font-playfair font-bold text-xl text-coffee-500">
                  ₹{order.totalAmount}
                </span>
              </div>
            </div>
          )}

          {/* Progress tracker */}
          {order && currentStep >= 0 && (
            <div className="bg-white border border-cream-200 rounded-2xl p-5 mb-6 shadow-sm">
              <p className="font-poppins text-xs font-bold text-coffee-400 uppercase
                            tracking-widest mb-4 text-left">
                Order Progress
              </p>
              <div className="flex items-center justify-between">
                {STATUS_STEPS.map((step, i) => (
                  <div key={step.status} className="flex flex-col items-center flex-1">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center
                                    text-lg border-2 transition-all duration-300
                                    ${i <= currentStep
                                      ? "bg-coffee-500 border-coffee-500 text-cream-100"
                                      : "bg-gray-100 border-gray-200 text-gray-400"}`}>
                      {i <= currentStep ? step.icon : "○"}
                    </div>
                    {i < STATUS_STEPS.length - 1 && (
                      <div className={`hidden sm:block absolute w-full h-0.5 mt-4
                                      ${i < currentStep ? "bg-coffee-500" : "bg-gray-200"}`} />
                    )}
                    <p className={`font-poppins text-[10px] font-semibold mt-2 text-center
                                   ${i <= currentStep ? "text-coffee-500" : "text-gray-400"}`}>
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pickup info */}
          <div className="bg-coffee-500/5 border border-coffee-500/15 rounded-2xl px-5 py-4 mb-8">
            <p className="font-poppins text-sm text-coffee-400 leading-relaxed">
              🏪 <strong className="text-coffee-500">Pickup from:</strong> Bite Cafe,
              12A Connaught Place, New Delhi — 110001<br/>
              ⏱️ Ready in approx. <strong className="text-coffee-500">15–30 minutes</strong>
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/menu" className="btn-primary">
              Order More
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/" className="btn-outline">Back to Home</Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
