import { createContext, useContext, useState, useEffect } from "react";
import { isMongoId } from "@/lib/api";

// ── Create the context ─────────────────────────────────────────────────────────
const CartContext = createContext(null);

// ── Provider component ─────────────────────────────────────────────────────────
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [mounted,   setMounted]   = useState(false);

  // Load cart from localStorage on first render.
  // Any item that does not carry a valid MongoDB _id (legacy carts built
  // from the old static catalog used numeric ids like 101) is dropped —
  // those ids can never be cast to ObjectId by the payment API.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("bite-cafe-cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCartItems(parsed.filter(
            (c) => isMongoId(c.id) && Number.isInteger(Number(c.qty)) && Number(c.qty) > 0
          ));
        }
      }
    } catch {
      setCartItems([]);
    }
    setMounted(true);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("bite-cafe-cart", JSON.stringify(cartItems));
    } catch {
      // silently ignore storage errors
    }
  }, [cartItems, mounted]);

  // ── Add item (or increase qty if already in cart) ──
  // Only accepts items carrying a valid MongoDB _id.
  const addToCart = (item) => {
    if (!isMongoId(item?.id)) return;   // never insert numeric/invalid ids
    setCartItems((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  // ── Remove item completely ──
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((c) => c.id !== id));
  };

  // ── Update quantity (remove if qty reaches 0) ──
  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  // ── Clear entire cart ──
  const clearCart = () => setCartItems([]);

  // ── Derived values ──
  const cartCount = cartItems.reduce((sum, c) => sum + c.qty, 0);
  const cartTotal = cartItems.reduce((sum, c) => sum + c.price * c.qty, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, cartCount, cartTotal, addToCart, removeFromCart, updateQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

// ── Custom hook — use this in any component ────────────────────────────────────
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
