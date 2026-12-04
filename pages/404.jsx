import Head from "next/head";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page Not Found — Bite Cafe</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <Navbar />

      <main className="bg-cream-100 min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md">

          {/* Icon */}
          <div className="w-24 h-24 bg-coffee-500 rounded-3xl flex items-center justify-center
                          mx-auto mb-8 shadow-xl shadow-coffee-500/25">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                 className="w-12 h-12 text-cream-100">
              <path d="M18 8h1a4 4 0 010 8h-1" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 1v3M10 1v3M14 1v3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Text */}
          <p className="font-poppins text-sm font-semibold tracking-[0.2em] uppercase
                        text-caramel mb-3">
            404 — Page Not Found
          </p>
          <h1 className="font-playfair font-bold text-4xl sm:text-5xl text-coffee-500
                         leading-tight mb-4">
            Oops! We spilled the coffee.
          </h1>
          <p className="font-poppins text-coffee-200 text-base leading-relaxed mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back to something delicious.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary">
              Back to Home
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-4 h-4">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link href="/menu" className="btn-outline">
              View Menu
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
