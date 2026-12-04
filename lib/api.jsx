import axios from "axios";

// ── Base axios instance for the Bite Cafe backend ─────────────────────────────
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
  withCredentials: true,   // send admin auth cookies with every request
  headers: { "Content-Type": "application/json" },
});

/* ═══════════════════════════════════════════════════════════════════════════
   FOOD API  (GET /api/food, GET /api/food/:id)
   ═══════════════════════════════════════════════════════════════════════════ */

/** Fetch every available food item from MongoDB. */
export async function fetchFoods() {
  const { data } = await api.get("/api/food");
  if (!data?.success || !Array.isArray(data.data)) {
    throw new Error(data?.message || "Failed to load menu items.");
  }
  return data.data.map(mapFoodDoc);
}

/** Fetch a single food item by its MongoDB _id. */
export async function fetchFoodById(id) {
  const { data } = await api.get(`/api/food/${id}`);
  if (!data?.success || !data?.data) {
    throw new Error(data?.message || "Food item not found.");
  }
  return mapFoodDoc(data.data);
}

/* ═══════════════════════════════════════════════════════════════════════════
   ORDERS API  (payment creation & verification)
   ═══════════════════════════════════════════════════════════════════════════ */

/**
 * Step 1 — create a Razorpay payment order.
 * `items` must carry real MongoDB Food _ids.
 */
export async function createPaymentOrder(payload) {
  const { data } = await api.post("/api/orders/create-payment", payload);
  return data;   // { success, data: { orderId, razorpayOrderId, amount, keyId, ... } }
}

/** Step 2 — verify the Razorpay signature. */
export async function verifyPayment(payload) {
  const { data } = await api.post("/api/orders/verify-payment", payload);
  return data;
}

/* ═══════════════════════════════════════════════════════════════════════════
   SHARED MAPPERS
   ═══════════════════════════════════════════════════════════════════════════ */

/**
 * Map a DB Food document to the frontend item shape.
 * `id` is the MongoDB _id — the ONLY id used by the cart and the
 * payment API (fixes the "Cast to ObjectId failed for value 101" error).
 */
export function mapFoodDoc(f) {
  return {
    _id:           f._id,
    id:            f._id,           // cart + checkout use this
    name:          f.name,
    description:   f.description || "",
    price:         f.price,
    rating:        f.rating ?? 4.5,
    reviews:       f.reviews ?? 0,
    tag:           f.tag || undefined,
    category:      (f.category || "Other").toLowerCase(),
    image:         f.image?.url || "",
    isAvailable:   f.isAvailable !== false,
  };
}

/** True when the value is a 24-char hex MongoDB ObjectId. */
export function isMongoId(value) {
  return typeof value === "string" && /^[0-9a-fA-F]{24}$/.test(value);
}

/** Extract a friendly error message from an axios error. */
export function apiErrorMessage(err, fallback = "Something went wrong. Please try again.") {
  return err?.response?.data?.message || err?.message || fallback;
}
