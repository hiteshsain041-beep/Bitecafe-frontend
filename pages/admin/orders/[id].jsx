import { useState, useEffect } from "react";
import Head  from "next/head";
import Image from "next/image";
import Link  from "next/link";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import AdminLayout from "@/components/admin/AdminLayout";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const STATUS_STEPS = [
  "Pending", "Confirmed", "Preparing", "Ready for Pickup", "Picked Up",
];

const ORDER_STATUS_STYLES = {
  Pending:            "bg-yellow-100  text-yellow-700",
  Confirmed:          "bg-blue-100    text-blue-700",
  Preparing:          "bg-orange-100  text-orange-700",
  "Ready for Pickup": "bg-purple-100  text-purple-700",
  "Picked Up":        "bg-green-100   text-green-700",
  Cancelled:          "bg-red-100     text-red-700",
};

const PAY_STATUS_STYLES = {
  Pending:  "bg-gray-100  text-gray-600",
  Paid:     "bg-green-100 text-green-700",
  Failed:   "bg-red-100   text-red-700",
  Refunded: "bg-orange-100 text-orange-700",
};

function fmt(d) {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function AdminOrderDetail() {
  const router    = useRouter();
  const { id }    = router.query;

  const [order,       setOrder]       = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [fetchError,  setFetchError]  = useState("");
  const [updating,    setUpdating]    = useState(false);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      setFetchError("");
      try {
        const res  = await fetch(`${API}/api/orders/${id}`, { credentials: "include" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Order not found");
        setOrder(data.data);
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleStatus = async (newStatus) => {
    setUpdating(true);
    const tid = toast.loading(`Setting → ${newStatus}…`);
    try {
      const res  = await fetch(`${API}/api/orders/${id}/status`, {
        method:      "PUT",
        credentials: "include",
        headers:     { "Content-Type": "application/json" },
        body:        JSON.stringify({ orderStatus: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
      setOrder(data.data);
      toast.success(`Status → ${newStatus}`, { id: tid });
    } catch (err) {
      toast.error(err.message, { id: tid });
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Order Detail">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-gray-100
                        shadow-sm p-8 animate-pulse h-96" />
      </AdminLayout>
    );
  }

  if (fetchError) {
    return (
      <AdminLayout title="Order Detail">
        <div className="max-w-2xl mx-auto bg-red-50 border border-red-200
                        rounded-2xl p-6 text-center">
          <p className="font-poppins font-semibold text-red-700 mb-4">{fetchError}</p>
          <Link href="/admin/orders"
                className="font-poppins text-sm font-semibold text-coffee-500 hover:underline">
            ← Back to Orders
          </Link>
        </div>
      </AdminLayout>
    );
  }

  const currentStep = STATUS_STEPS.indexOf(order.orderStatus);
  const isFinal     = order.orderStatus === "Picked Up" || order.orderStatus === "Cancelled";

  return (
    <>
      <Head>
        <title>{order.orderNumber} — Bite Cafe Admin</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <AdminLayout title="Order Detail">
        <div className="max-w-2xl mx-auto">

          {/* Back */}
          <Link href="/admin/orders"
                className="flex items-center gap-2 font-poppins text-sm font-semibold
                           text-gray-400 hover:text-coffee-500 transition-colors mb-6">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            All Orders
          </Link>

          {/* Order header */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <p className="font-poppins text-xs text-caramel font-bold uppercase tracking-widest">
                  {order.orderNumber}
                </p>
                <p className="font-poppins text-xs text-gray-400 mt-0.5">{fmt(order.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`font-poppins text-xs font-bold px-3 py-1.5 rounded-full
                                 ${ORDER_STATUS_STYLES[order.orderStatus] || "bg-gray-100 text-gray-600"}`}>
                  {order.orderStatus}
                </span>
                <span className={`font-poppins text-xs font-bold px-3 py-1.5 rounded-full
                                 ${PAY_STATUS_STYLES[order.paymentStatus] || ""}`}>
                  {order.paymentStatus}
                </span>
              </div>
            </div>

            {/* Customer */}
            <div className="grid sm:grid-cols-3 gap-4 py-4 border-t border-gray-100">
              <div>
                <p className="font-poppins text-xs text-gray-400 uppercase tracking-widest mb-1">Name</p>
                <p className="font-poppins font-semibold text-sm text-coffee-500">{order.customerName}</p>
              </div>
              <div>
                <p className="font-poppins text-xs text-gray-400 uppercase tracking-widest mb-1">Phone</p>
                <p className="font-poppins font-semibold text-sm text-coffee-500">{order.phone}</p>
              </div>
              <div>
                <p className="font-poppins text-xs text-gray-400 uppercase tracking-widest mb-1">Email</p>
                <p className="font-poppins font-semibold text-sm text-coffee-500 break-all">{order.email}</p>
              </div>
              {order.notes && (
                <div className="sm:col-span-3">
                  <p className="font-poppins text-xs text-gray-400 uppercase tracking-widest mb-1">Notes</p>
                  <p className="font-poppins text-sm text-coffee-400 italic">{order.notes}</p>
                </div>
              )}
            </div>

            {/* Progress tracker */}
            {order.orderStatus !== "Cancelled" && (
              <div className="py-4 border-t border-gray-100">
                <p className="font-poppins text-xs text-gray-400 uppercase tracking-widest mb-4">
                  Order Progress
                </p>
                <div className="flex items-start">
                  {STATUS_STEPS.map((step, i) => (
                    <div key={step} className="flex flex-1 flex-col items-center relative">
                      {/* Connector line */}
                      {i < STATUS_STEPS.length - 1 && (
                        <div className={`absolute top-4 left-1/2 w-full h-0.5 z-0
                                        ${i < currentStep ? "bg-coffee-500" : "bg-gray-200"}`} />
                      )}
                      {/* Dot */}
                      <div className={`relative z-10 w-8 h-8 rounded-full flex items-center
                                       justify-center text-xs font-bold border-2
                                       ${i <= currentStep
                                         ? "bg-coffee-500 border-coffee-500 text-cream-100"
                                         : "bg-white border-gray-200 text-gray-400"}`}>
                        {i < currentStep ? "✓" : i + 1}
                      </div>
                      <p className={`font-poppins text-[9px] font-semibold mt-1.5 text-center
                                     leading-tight max-w-[56px]
                                     ${i <= currentStep ? "text-coffee-500" : "text-gray-400"}`}>
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Status action buttons */}
            {!isFinal && (
              <div className="pt-4 border-t border-gray-100">
                <p className="font-poppins text-xs text-gray-400 uppercase tracking-widest mb-3">
                  Update Status
                </p>
                <div className="flex flex-wrap gap-2">
                  {STATUS_STEPS.filter((s) => STATUS_STEPS.indexOf(s) > currentStep).map((s) => (
                    <button key={s} onClick={() => handleStatus(s)} disabled={updating}
                            className={`font-poppins text-xs font-bold px-4 py-2 rounded-full
                                        border-2 transition-all duration-200
                                        ${ORDER_STATUS_STYLES[s]?.replace("bg-", "border-").split(" ")[0]
                                          ? ""
                                          : ""}
                                        bg-white border-gray-200 text-coffee-400
                                        hover:bg-coffee-500 hover:border-coffee-500
                                        hover:text-cream-100 disabled:opacity-60`}>
                      → {s}
                    </button>
                  ))}
                  <button onClick={() => handleStatus("Cancelled")} disabled={updating}
                          className="font-poppins text-xs font-bold px-4 py-2 rounded-full
                                     border-2 border-red-200 text-red-500 bg-white
                                     hover:bg-red-500 hover:text-white hover:border-red-500
                                     transition-all duration-200 disabled:opacity-60">
                    Cancel Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Items */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-5">
            <div className="bg-gray-50 border-b border-gray-100 px-5 py-3.5">
              <h3 className="font-playfair font-bold text-base text-coffee-500">
                Ordered Items
              </h3>
            </div>
            <div className="divide-y divide-gray-50">
              {order.items?.map((item, i) => (
                <div key={i} className="flex gap-4 p-4 items-center">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden
                                  bg-cream-100 shrink-0 border border-cream-200">
                    {item.image ? (
                      <Image src={item.image} alt={item.name} fill
                             sizes="64px"
                             className="object-cover" unoptimized />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xl">🍽️</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-poppins font-semibold text-sm text-coffee-500">{item.name}</p>
                    <p className="font-poppins text-xs text-gray-400">{item.category}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-poppins font-bold text-sm text-coffee-500">₹{item.price * item.qty}</p>
                    <p className="font-poppins text-xs text-gray-400">₹{item.price} × {item.qty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price summary */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between">
                <span className="font-poppins text-gray-500">Subtotal</span>
                <span className="font-poppins font-semibold text-coffee-500">₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-poppins text-gray-500">Tax (5%)</span>
                <span className="font-poppins font-semibold text-coffee-500">₹{order.tax}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-gray-100">
                <span className="font-playfair font-bold text-lg text-coffee-500">Total</span>
                <span className="font-playfair font-bold text-2xl text-coffee-500">
                  ₹{order.totalAmount}
                </span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="font-poppins text-xs text-gray-400">Payment Method</span>
                <span className="font-poppins text-xs font-semibold text-coffee-400">
                  {order.paymentMethod}
                </span>
              </div>
              {order.razorpayPaymentId && (
                <div className="flex justify-between">
                  <span className="font-poppins text-xs text-gray-400">Razorpay Payment ID</span>
                  <span className="font-poppins text-xs text-gray-400 font-mono">
                    {order.razorpayPaymentId}
                  </span>
                </div>
              )}
            </div>
          </div>

        </div>
      </AdminLayout>
    </>
  );
}
