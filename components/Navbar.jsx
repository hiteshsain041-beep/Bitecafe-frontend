import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { label: "Home",    href: "/"        },
  { label: "Menu",    href: "/menu"    },
  { label: "About",   href: "/about"   },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router   = useRouter();
  const { cartCount } = useCart();

  // Which nav link is active based on current route
  const activeLabel = navLinks.find((l) => l.href === router.pathname)?.label ?? "";

  /* ── Scroll shadow ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Lock body scroll when mobile drawer is open ── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md shadow-coffee-500/10 py-3"
            : "bg-transparent py-5"}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-coffee-500 rounded-xl flex items-center justify-center
                            shadow-md shadow-coffee-500/40 group-hover:scale-105 transition-transform duration-300">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-cream-100"
                   stroke="currentColor" strokeWidth="1.8">
                <path d="M18 8h1a4 4 0 010 8h-1" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 1v3M10 1v3M14 1v3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="leading-tight">
              <span className="font-playfair font-bold text-xl text-coffee-500 tracking-tight">Bite</span>
              <span className="font-playfair font-bold text-xl text-caramel tracking-tight"> Cafe</span>
              <p className="text-[9px] font-poppins font-semibold tracking-[0.18em] text-coffee-200 uppercase -mt-0.5">
                Est. 2018
              </p>
            </div>
          </Link>

          {/* ── Desktop nav links ── */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`relative font-poppins font-semibold text-sm tracking-wide
                            transition-colors duration-300
                            after:absolute after:bottom-[-4px] after:left-0 after:h-[2px]
                            after:bg-caramel after:transition-all after:duration-300
                            ${activeLabel === label
                              ? "text-caramel after:w-full"
                              : "text-coffee-300 hover:text-caramel after:w-0 hover:after:w-full"
                            }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* ── Right: Cart + hamburger ── */}
          <div className="flex items-center gap-3">

            {/* Cart button — links to /cart page */}
            <Link
              href="/cart"
              className="relative flex items-center gap-2 bg-coffee-500 hover:bg-coffee-300
                         text-cream-100 font-poppins font-semibold text-sm px-5 py-2.5
                         rounded-full transition-all duration-300 hover:shadow-lg
                         hover:shadow-coffee-500/30 hover:-translate-y-0.5 active:translate-y-0 group"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-4 h-4 group-hover:scale-110 transition-transform duration-200">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
                      strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round"/>
                <path d="M16 10a4 4 0 01-8 0" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-cream-300
                                 text-coffee-500 text-[10px] font-bold rounded-full
                                 flex items-center justify-center border-2 border-white animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5
                         rounded-xl hover:bg-cream-200 transition-colors duration-200"
            >
              <span className={`block w-6 h-0.5 bg-coffee-500 rounded-full transition-all duration-300
                ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-0.5 bg-coffee-500 rounded-full transition-all duration-300
                ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-coffee-500 rounded-full transition-all duration-300
                ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile drawer overlay ── */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500
          ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-coffee-500/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className={`absolute top-0 right-0 h-full w-[85vw] max-w-xs bg-white shadow-2xl flex flex-col
                      transition-transform duration-500
                      ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-cream-200">
            <span className="font-playfair font-bold text-lg text-coffee-500">Navigation</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full
                         hover:bg-cream-200 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                   className="w-4 h-4 text-coffee-400">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* Drawer nav links */}
          <nav className="flex flex-col px-6 py-8 gap-2 flex-1">
            {navLinks.map(({ label, href }, i) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-poppins
                            font-semibold text-base transition-all duration-200
                            ${activeLabel === label
                              ? "bg-coffee-500 text-cream-100"
                              : "text-coffee-400 hover:bg-cream-100 hover:text-coffee-500"
                            }`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {label}
              </Link>
            ))}
            {/* Cart link in drawer */}
            <Link
              href="/cart"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3.5 rounded-xl
                          font-poppins font-semibold text-base transition-all duration-200
                          ${router.pathname === "/cart"
                            ? "bg-coffee-500 text-cream-100"
                            : "text-coffee-400 hover:bg-cream-100 hover:text-coffee-500"
                          }`}
            >
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="bg-coffee-500 text-cream-100 text-xs font-bold
                                 px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>

          {/* Drawer footer */}
          <div className="px-6 pb-8 pt-4 border-t border-cream-200">
            <p className="font-poppins text-xs text-coffee-200 text-center">
              © 2026 Bite Cafe · All rights reserved
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
