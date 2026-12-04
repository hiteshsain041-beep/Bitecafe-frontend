import "@/styles/globals.css";
import { CartProvider }  from "@/context/CartContext";
import { AdminProvider } from "@/context/AdminContext";
import { Toaster }       from "react-hot-toast";
import { useRouter }     from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // Wrap admin pages in AdminProvider; keep customer pages untouched
  const isAdminRoute = router.pathname.startsWith("/admin");

  return (
    <CartProvider>
      {isAdminRoute ? (
        <AdminProvider>
          <Component {...pageProps} />
        </AdminProvider>
      ) : (
        <Component {...pageProps} />
      )}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            fontFamily:   "'Poppins', sans-serif",
            fontSize:     "14px",
            background:   "#3B2416",
            color:        "#F5EBDD",
            borderRadius: "12px",
            padding:      "12px 16px",
          },
          success: { iconTheme: { primary: "#8B5E3C", secondary: "#F5EBDD" } },
          error:   { iconTheme: { primary: "#ef4444", secondary: "#F5EBDD" } },
        }}
      />
    </CartProvider>
  );
}
