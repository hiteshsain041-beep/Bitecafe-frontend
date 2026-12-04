import { useState } from "react";
import Link from "next/link";

const footerLinks = {
  Explore: [
    { label: "Home",    href: "/"        },
    { label: "Menu",    href: "/menu"    },
    { label: "About Us",href: "/about"   },
    { label: "Contact", href: "/contact" },
  ],
  Menu: [
    { label: "Espresso",      href: "/menu" },
    { label: "Cold Brews",    href: "/menu" },
    { label: "Lattes",        href: "/menu" },
    { label: "Seasonal Picks",href: "/menu" },
  ],
  Support: [
    { label: "FAQs",          href: "/contact" },
    { label: "Catering",      href: "/contact" },
    { label: "Reservations",  href: "/contact" },
    { label: "Gift Cards",    href: "/contact" },
  ],
};

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/bitecafe.in/",
    path: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 2h11A4.5 4.5 0 0122 6.5v11a4.5 4.5 0 01-4.5 4.5h-11A4.5 4.5 0 012 17.5v-11A4.5 4.5 0 016.5 2z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/bitecafe.in/",
    path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/bitecafe_in",
    path: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
  },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/bitecafe/",
    path: "M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.853 0 1.267.641 1.267 1.408 0 .858-.546 2.141-.828 3.329-.236.995.499 1.806 1.476 1.806 1.772 0 3.137-1.868 3.137-4.566 0-2.387-1.715-4.057-4.163-4.057-2.837 0-4.502 2.128-4.502 4.329 0 .857.329 1.776.741 2.279.081.099.093.185.069.286-.076.312-.244.995-.277 1.134-.044.183-.145.221-.335.133-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z",
  },
];

export default function Footer() {
  const [email, setEmail]       = useState("");
  const [subStatus, setSubStatus] = useState("idle"); // idle | loading | done | error

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setSubStatus("error");
      return;
    }
    setSubStatus("loading");
    setTimeout(() => {
      setSubStatus("done");
      setEmail("");
    }, 1200);
  };

  return (
    <footer className="bg-coffee-500 text-cream-100 relative overflow-hidden">

      {/* ── Dot-grid pattern ── */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #F5EBDD 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* ── Curved top edge ── */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg"
             className="w-full" preserveAspectRatio="none">
          <path d="M0 56 C360 0 1080 0 1440 56 L1440 0 L0 0 Z" fill="#ffffff"/>
        </svg>
      </div>

      {/* ── Newsletter banner ── */}
      <div className="relative pt-16 pb-10 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-coffee-400 to-mocha rounded-3xl px-6 sm:px-8 py-10
                        md:px-12 flex flex-col md:flex-row items-center justify-between gap-8
                        shadow-2xl shadow-black/20 relative overflow-hidden">
          {/* bg decorative circle */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full
                          -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          <div className="absolute left-1/3 bottom-0 w-40 h-40 bg-white/5 rounded-full
                          translate-y-1/2 pointer-events-none" />

          <div className="relative text-center md:text-left">
            <p className="font-poppins text-cream-200/80 text-xs font-semibold tracking-[0.2em]
                          uppercase mb-2">
              Stay in the Loop
            </p>
            <h3 className="font-playfair font-bold text-2xl md:text-3xl text-cream-50">
              Get exclusive offers &amp; coffee tips
            </h3>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="relative flex flex-col sm:flex-row items-stretch gap-3 w-full md:w-auto md:min-w-[400px]"
          >
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setSubStatus("idle"); }}
                placeholder="Enter your email address"
                className={`w-full bg-white/10 border text-cream-50 placeholder:text-cream-100/60
                            font-poppins text-sm px-5 py-3.5 rounded-full outline-none
                            focus:bg-white/20 transition-all duration-200
                            ${subStatus === "error" ? "border-red-400" : "border-white/20 focus:border-white/50"}`}
              />
              {subStatus === "error" && (
                <p className="font-poppins text-xs text-red-300 mt-1 pl-4">Please enter a valid email.</p>
              )}
              {subStatus === "done" && (
                <p className="font-poppins text-xs text-green-300 mt-1 pl-4">✓ You're subscribed — welcome!</p>
              )}
            </div>
            <button
              type="submit"
              disabled={subStatus === "loading" || subStatus === "done"}
              className="bg-cream-50 text-coffee-500 font-poppins font-bold text-sm px-7 py-3.5
                         rounded-full hover:bg-cream-100 transition-colors duration-200
                         disabled:opacity-70 whitespace-nowrap shadow-md shrink-0"
            >
              {subStatus === "loading" ? "Subscribing…" : subStatus === "done" ? "Subscribed ✓" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="relative px-6 md:px-12 lg:px-24 max-w-7xl mx-auto pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12
                        border-b border-white/10">

          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-coffee-400 rounded-xl flex items-center justify-center shadow-md">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-cream-50"
                     stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 8h1a4 4 0 010 8h-1" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 1v3M10 1v3M14 1v3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="leading-tight">
                <span className="font-playfair font-bold text-xl text-cream-50">Bite</span>
                <span className="font-playfair font-bold text-xl text-coffee-100"> Cafe</span>
                <p className="text-[9px] font-poppins font-semibold tracking-[0.18em]
                              text-cream-100/60 uppercase -mt-0.5">
                  Est. 2018
                </p>
              </div>
            </div>

            <p className="font-poppins text-cream-100/70 text-sm leading-relaxed max-w-xs">
              Handcrafted coffee, warm pastries, and a space that feels like home. 
              Every cup is a moment worth savouring.
            </p>

            {/* Opening hours pill */}
            <div className="flex items-center gap-2 bg-white/5 border border-white/10
                            rounded-full px-4 py-2 w-fit">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-poppins text-xs font-semibold text-cream-100/80">
                Open Today · 8:00am – 10:00pm
              </span>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socials.map(({ name, href, path }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center
                             text-cream-100/70 hover:bg-coffee-400 hover:text-cream-50
                             transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                       className="w-4 h-4">
                    <path d={path}/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="flex flex-col gap-4">
              <h4 className="font-playfair font-bold text-cream-50 text-base">{heading}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="font-poppins text-sm text-cream-100/60 hover:text-cream-50
                                 transition-colors duration-200 hover:pl-1 inline-block
                                 transition-[color,padding] duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8">
          <p className="font-poppins text-xs text-cream-100/50">
            © {new Date().getFullYear()} Bite Cafe. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-poppins text-xs text-cream-100/50 hover:text-cream-100
                           transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 font-poppins text-xs font-semibold
                       text-cream-100/60 hover:text-cream-50 transition-colors duration-200 group"
          >
            Back to top
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                 className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform duration-200">
              <path d="M18 15l-6-6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
