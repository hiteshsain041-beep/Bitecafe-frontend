import { useState, useEffect, useCallback } from "react";
import Head   from "next/head";
import Image  from "next/image";
import Link  from "next/link";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchFoodById, apiErrorMessage, isMongoId } from "@/lib/api";
import { useCart } from "@/context/CartContext";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} viewBox="0 0 24 24" fill="currentColor"
             className={`w-4 h-4 ${star <= Math.round(rating) ? "text-amber-400" : "text-coffee-100"}`}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
      <span className="font-poppins text-sm font-semibold text-coffee-300 ml-1">
        {Number(rating).toFixed(1)}
      </span>
    </div>
  );
}

export default function FoodDetailsPage() {
  const router = useRouter();
  const { id } = router.query;   // MongoDB _id
  const { addToCart } = useCart();

  const [food,    setFood]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,  setError]   = useState("");
  const [notFound, setNotFound] = useState(false);
  const [added,  setAdded]   = useState(false);
  const [imgErr, setImgErr]  = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    if (!isMongoId(id)) {
      setLoading(false);
      setNotFound(true);
      return;
    }
    setLoading(true);
    setError("");
    setNotFound(false);
    try {
      setFood(await fetchFoodById(id));
    } catch (err) {
      if (err?.response?.status === 404) setNotFound(true);
      else setError(apiErrorMessage(err, "Could not load this item. Please try again."));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  const handleAddToCart = () => {
    if (!food) return;
    addToCart(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const categoryEmoji = { coffee: "☕", tea: "🍵", burgers: "🍔", pizza: "🍕", desserts: "🍰" };

  return (
    <>
      <Head>
        <title>{food ? `${food.name} — Bite Cafe` : "Food — Bite Cafe"}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <Navbar />

      <main className="bg-cream-50 min-h-screen pt-24 pb-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8">
            <Link href="/menu"
                  className="font-poppins text-xs font-semibold text-coffee-200
                             hover:text-coffee-400 transition-colors uppercase tracking-widest">
              Menu
            </Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 className="w-3 h-3 text-coffee-100">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-poppins text-xs font-semibold text-mocha uppercase tracking-widest truncate max-w-[50vw]">
              {food?.name ?? "Food"}
            </span>
          </div>

          {/* ── Loading ── */}
          {loading && (
            <div className="grid md:grid-cols-2 gap-8 animate-pulse">
              <div className="h-80 md:h-96 bg-cream-200 rounded-3xl" />
              <div className="flex flex-col gap-4">
                <div className="h-4 bg-cream-200 rounded-full w-24" />
                <div className="h-10 bg-cream-200 rounded-full w-3/4" />
                <div className="h-3 bg-cream-200 rounded-full w-full" />
                <div className="h-3 bg-cream-200 rounded-full w-5/6" />
                <div className="h-3 bg-cream-200 rounded-full w-2/3" />
                <div className="h-12 bg-cream-200 rounded-full w-40 mt-4" />
              </div>
            </div>
          )}

          {/* ── Error ── */}
          {error && !loading && (
            <div className="flex flex-col items-center justify-center py-20 gap-5 text-center">
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-4xl">⚠️</div>
              <p className="font-poppins text-coffee-200 text-sm max-w-xs">{error}</p>
              <button onClick={load} className="btn-primary">Try Again</button>
            </div>
          )}

          {/* ── Not found / bad id ── */}
          {notFound && !loading && (
            <div className="flex flex-col items-center justify-center py-20 gap-5 text-center">
              <div className="w-24 h-24 bg-cream-100 rounded-full flex items-center justify-center text-5xl">🍽️</div>
              <div>
                <h2 className="font-playfair font-bold text-2xl text-coffee-500 mb-2">Item not found</h2>
                <p className="font-poppins text-coffee-200 text-sm max-w-xs">
                  This item is no longer on our menu.
                </p>
              </div>
              <Link href="/menu" className="btn-primary">Back to Menu</Link>
            </div>
          )}

          {/* ── Food details ── */}
          {food && !loading && !error && (
            <div className="grid md:grid-cols-2 gap-10 items-start">

              {/* Image */}
              <div className="relative h-80 md:h-[28rem] rounded-3xl overflow-hidden
                              bg-cream-100 border border-cream-200 shadow-lg">
                {imgErr || !food.image ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                    <span className="text-8xl">{categoryEmoji[food.category] ?? "🍽️"}</span>
                    <span className="font-poppins text-xs text-coffee-200 font-semibold uppercase tracking-widest">
                      {food.category}
                    </span>
                  </div>
                ) : (
                  <Image src={food.image} alt={food.name} fill
                         sizes="(max-width: 768px) 100vw, 50vw"
                         className="object-cover" onError={() => setImgErr(true)} unoptimized />
                )}
              </div>

              {/* Info */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="bg-coffee-400/10 text-coffee-400 font-poppins text-xs
                                   font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                    {food.category}
                  </span>
                  {food.tag && (
                    <span className="bg-mocha/10 text-mocha font-poppins text-xs
                                     font-bold px-3 py-1.5 rounded-full">
                      {food.tag}
                    </span>
                  )}
                </div>

                <h1 className="font-playfair font-bold text-4xl md:text-5xl text-coffee-500 leading-tight">
                  {food.name}
                </h1>

                <StarRating rating={food.rating} />
                <span className="font-poppins text-xs text-coffee-100 -mt-2">
                  ({food.reviews} reviews)
                </span>

                <p className="font-poppins text-coffee-200 text-base leading-relaxed">
                  {food.description || "A delicious item from our kitchen."}
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4 mt-4
                                bg-white rounded-2xl border border-cream-200 shadow-sm p-5">
                  <span className="font-playfair font-bold text-3xl text-coffee-500">
                    ₹{food.price}
                  </span>
                  <button
                    onClick={handleAddToCart}
                    disabled={!food.isAvailable}
                    className={`flex items-center gap-2 px-7 py-3.5 rounded-full font-poppins
                                font-bold text-sm transition-all duration-300
                                ${!food.isAvailable
                                  ? "bg-cream-200 text-coffee-200 cursor-not-allowed"
                                  : added
                                    ? "bg-green-500 text-white scale-95"
                                    : "bg-coffee-400 text-cream-50 hover:bg-coffee-500 hover:shadow-lg hover:shadow-coffee-400/30 hover:-translate-y-0.5"
                                }`}
                  >
                    {!food.isAvailable ? (
                      "Currently Unavailable"
                    ) : added ? (
                      <>✓ Added!</>
                    ) : (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                             className="w-4 h-4">
                          <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>

                <p className="font-poppins text-xs text-coffee-100 mt-1">
                  🏪 Pickup only · Ready 15–30 minutes after payment
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
