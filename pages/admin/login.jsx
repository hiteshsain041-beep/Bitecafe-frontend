import { useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { useAdmin }  from "@/context/AdminContext";

export default function AdminLogin() {
  const router          = useRouter();
  const { admin, loading, login } = useAdmin();

  const [email,       setEmail]       = useState("");
  const [password,    setPassword]    = useState("");
  const [showPass,    setShowPass]    = useState(false);
  const [submitting,  setSubmitting]  = useState(false);
  const [error,       setError]       = useState("");

  // If already authenticated, go straight to dashboard
  useEffect(() => {
    if (!loading && admin) router.replace("/admin");
  }, [admin, loading, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      router.replace("/admin");
    } catch (err) {
      // Always show generic message — never leak which field was wrong
      setError(err.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  };

  // Show nothing while checking existing session (avoids flash)
  if (loading) {
    return (
      <div className="min-h-screen bg-coffee-500 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-cream-100/30 border-t-cream-100
                        rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Admin Login — Bite Cafe</title>
        <meta name="robots" content="noindex,nofollow" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <div className="min-h-screen bg-coffee-500 flex items-center justify-center
                      px-4 font-poppins">

        {/* Dot-grid background */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
             style={{ backgroundImage: "radial-gradient(circle, #F5EBDD 1px, transparent 1px)",
                      backgroundSize:  "28px 28px" }} />

        <div className="relative w-full max-w-sm">

          {/* Card */}
          <div className="bg-white rounded-3xl shadow-2xl shadow-black/30 overflow-hidden">

            {/* Top bar */}
            <div className="bg-coffee-500 px-8 py-8 text-center">
              <div className="w-14 h-14 bg-caramel rounded-2xl flex items-center justify-center
                              mx-auto mb-4 shadow-lg shadow-black/20">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"
                     className="w-7 h-7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8h1a4 4 0 010 8h-1"/>
                  <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
                  <line x1="6" y1="1" x2="6" y2="4"/>
                  <line x1="10" y1="1" x2="10" y2="4"/>
                  <line x1="14" y1="1" x2="14" y2="4"/>
                </svg>
              </div>
              <h1 className="font-playfair font-bold text-2xl text-cream-100">
                Bite Cafe
              </h1>
              <p className="font-poppins text-xs text-cream-100/60 mt-1 tracking-widest uppercase">
                Admin Panel
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="px-8 py-8 flex flex-col gap-5">
              <div>
                <h2 className="font-playfair font-bold text-xl text-coffee-500">
                  Sign in
                </h2>
                <p className="font-poppins text-xs text-gray-400 mt-1">
                  Enter your admin credentials to continue.
                </p>
              </div>

              {/* Error message */}
              {error && (
                <div className="flex items-start gap-2.5 bg-red-50 border border-red-200
                                rounded-xl px-4 py-3">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                       className="w-4 h-4 text-red-500 shrink-0 mt-0.5" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <p className="font-poppins text-xs text-red-600 font-medium leading-snug">
                    {error}
                  </p>
                </div>
              )}

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email"
                       className="font-poppins text-xs font-bold text-coffee-400
                                  uppercase tracking-widest">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  placeholder="admin@bitecafe.in"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3
                             font-poppins text-sm text-coffee-500
                             placeholder:text-gray-300 outline-none
                             focus:ring-2 focus:ring-caramel/30 focus:border-caramel
                             transition-all duration-200"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="password"
                       className="font-poppins text-xs font-bold text-coffee-400
                                  uppercase tracking-widest">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPass ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(""); }}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12
                               font-poppins text-sm text-coffee-500
                               placeholder:text-gray-300 outline-none
                               focus:ring-2 focus:ring-caramel/30 focus:border-caramel
                               transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2
                               text-gray-400 hover:text-coffee-500 transition-colors"
                    aria-label={showPass ? "Hide password" : "Show password"}
                  >
                    {showPass ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                           className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                           className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2
                           bg-coffee-500 text-cream-100 font-poppins font-semibold
                           text-sm py-3.5 rounded-xl hover:bg-caramel
                           transition-colors duration-200
                           disabled:opacity-60 disabled:cursor-not-allowed mt-1"
              >
                {submitting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10"
                              stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Signing in…
                  </>
                ) : "Sign In"}
              </button>
            </form>
          </div>

          {/* Back to website link */}
          <p className="text-center mt-5">
            <a href="/"
               className="font-poppins text-xs text-cream-100/50 hover:text-cream-100
                          transition-colors">
              ← Back to Bite Cafe website
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
