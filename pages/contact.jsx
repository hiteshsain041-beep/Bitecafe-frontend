import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// ── Contact info ──────────────────────────────────────────────────────────────
const INFO = [
  {
    emoji: "📍",
    label: "Our Address",
    lines: ["12A, Connaught Place", "New Delhi – 110001, India"],
  },
  {
    emoji: "📞",
    label: "Phone",
    lines: ["+91 98765 43210", "Mon – Sun, 8am – 10pm"],
  },
  {
    emoji: "✉️",
    label: "Email",
    lines: ["hello@bitecafe.in", "We reply within 24 hours"],
  },
  {
    emoji: "🕐",
    label: "Opening Hours",
    lines: ["Mon – Fri: 8:00am – 10:00pm", "Sat – Sun: 9:00am – 11:00pm"],
  },
];

const SUBJECTS = [
  "General Enquiry",
  "Table Reservation",
  "Catering / Events",
  "Feedback",
  "Franchise Enquiry",
  "Other",
];

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim())    errors.name    = "Name is required.";
  if (!form.email.trim())   errors.email   = "Email is required.";
  else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = "Enter a valid email address.";
  if (form.phone && !/^\+?[\d\s\-().]{7,15}$/.test(form.phone))
    errors.phone = "Enter a valid phone number.";
  if (!form.subject)        errors.subject = "Please select a subject.";
  if (!form.message.trim()) errors.message = "Message cannot be empty.";
  return errors;
}

export default function ContactPage() {
  const [form,      setForm]      = useState(EMPTY);
  const [errors,    setErrors]    = useState({});
  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError,  setApiError]  = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (apiError) setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setApiError("");

    try {
      const res  = await fetch(`${API}/api/contact`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          name:    form.name,
          email:   form.email,
          subject: form.subject,
          message: form.message,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message || "Failed to send message. Please try again.");
      }

      // Real success — message saved in MongoDB
      setSubmitted(true);
      setForm(EMPTY);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Shared input style helper
  const inputClass = (field) =>
    `w-full bg-white border rounded-xl px-4 py-3 font-poppins text-sm text-coffee-500
     placeholder:text-coffee-100 outline-none transition-all duration-200
     focus:ring-2 focus:ring-caramel/30 focus:border-caramel
     ${errors[field] ? "border-red-300 bg-red-50/40" : "border-cream-200"}`;

  return (
    <>
      <Head>
        <title>Contact Us — Bite Cafe</title>
        <meta name="description"
              content="Get in touch with Bite Cafe — reservations, catering, feedback, and more." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <Navbar />

      <main className="bg-cream-100 min-h-screen">

        {/* ════════════════════════════════════════════════════════
            HERO
        ════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden pt-32 pb-16 px-6 md:px-12 lg:px-24
                            bg-cream-100">
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
               style={{ backgroundImage: "radial-gradient(circle, #3B2416 1px, transparent 1px)",
                        backgroundSize: "28px 28px" }} />
          <div className="absolute right-0 top-0 w-80 h-80 bg-caramel/15 rounded-full
                          blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

          <div className="relative max-w-7xl mx-auto text-center">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <Link href="/"
                    className="font-poppins text-xs font-semibold text-coffee-200
                               hover:text-coffee-500 transition-colors uppercase tracking-widest">
                Home
              </Link>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-3 h-3 text-coffee-100">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-poppins text-xs font-semibold text-caramel uppercase tracking-widest">
                Contact
              </span>
            </div>
            <p className="font-poppins text-sm font-semibold tracking-[0.2em] uppercase
                          text-caramel mb-3">Get In Touch</p>
            <h1 className="font-playfair font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-coffee-500
                           leading-tight mb-5">
              We&apos;d Love to <span className="italic text-gradient">Hear From You</span>
            </h1>
            <p className="font-poppins text-coffee-200 text-lg max-w-xl mx-auto leading-relaxed">
              Whether it&apos;s a reservation, catering query, or just a kind word —
              our team is always happy to help.
            </p>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════
            MAIN CONTENT — info cards + form
        ════════════════════════════════════════════════════════ */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-10">

            {/* ── Left: contact info ── */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {INFO.map(({ emoji, label, lines }) => (
                <div key={label}
                     className="flex gap-4 p-5 bg-white rounded-2xl border border-cream-200
                                shadow-sm hover:shadow-md hover:border-caramel/30
                                transition-all duration-300 group">
                  <div className="w-12 h-12 bg-coffee-500 group-hover:bg-caramel rounded-xl
                                  flex items-center justify-center text-xl shrink-0
                                  transition-colors duration-200 shadow-md shadow-coffee-500/20">
                    {emoji}
                  </div>
                  <div>
                    <p className="font-poppins font-bold text-xs text-caramel uppercase
                                  tracking-widest mb-1">{label}</p>
                    {lines.map((line, i) => (
                      <p key={i} className="font-poppins text-coffee-300 text-sm leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Social row */}
              <div className="p-5 bg-white rounded-2xl border border-cream-200 shadow-sm">
                <p className="font-poppins font-bold text-xs text-caramel uppercase
                              tracking-widest mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { name: "Instagram", path: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 2h11A4.5 4.5 0 0122 6.5v11a4.5 4.5 0 01-4.5 4.5h-11A4.5 4.5 0 012 17.5v-11A4.5 4.5 0 016.5 2z" },
                    { name: "Facebook",  path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                    { name: "Twitter",   path: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
                  ].map(({ name, path }) => (
                    <button key={name} aria-label={name}
                            className="w-10 h-10 bg-cream-100 border border-cream-200 rounded-xl
                                       flex items-center justify-center text-coffee-300
                                       hover:bg-coffee-500 hover:text-cream-100 hover:border-coffee-500
                                       transition-all duration-200 hover:-translate-y-0.5">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                           strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d={path}/>
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right: form ── */}
            <div className="lg:col-span-3 bg-white rounded-3xl p-5 sm:p-8 border border-cream-200
                            shadow-sm relative overflow-hidden">
              {/* Decorative corner blob */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-caramel/8 rounded-full
                              -translate-y-1/2 translate-x-1/2 pointer-events-none" />

              {submitted ? (
                /* ── Success state ── */
                <div className="flex flex-col items-center justify-center min-h-[320px] sm:min-h-[480px]
                                gap-6 text-center relative z-10">
                  <div className="w-24 h-24 bg-green-50 rounded-full flex items-center
                                  justify-center border-2 border-green-200">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                         className="w-12 h-12 text-green-500">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-playfair font-bold text-3xl text-coffee-500 mb-3">
                      Message Sent! 🎉
                    </h3>
                    <p className="font-poppins text-coffee-200 text-base leading-relaxed max-w-sm">
                      Thank you for reaching out. Our team will get back to you within
                      24 hours. In the meantime, come in for a coffee! ☕
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 justify-center mt-2">
                    <button onClick={() => setSubmitted(false)} className="btn-outline">
                      Send Another Message
                    </button>
                    <Link href="/menu" className="btn-primary">View Our Menu</Link>
                  </div>
                </div>
              ) : (
                /* ── Contact form ── */
                <form onSubmit={handleSubmit} noValidate
                      className="relative z-10 flex flex-col gap-5">
                  <div>
                    <h2 className="font-playfair font-bold text-2xl text-coffee-500 mb-1">
                      Send Us a Message
                    </h2>
                    <p className="font-poppins text-coffee-200 text-sm">
                      Fill in the form below and we&apos;ll be in touch shortly.
                    </p>
                  </div>

                  {/* API-level error banner */}
                  {apiError && (
                    <div className="flex items-start gap-2.5 bg-red-50 border border-red-200
                                    rounded-xl px-4 py-3">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                           className="w-4 h-4 text-red-500 shrink-0 mt-0.5" strokeLinecap="round">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="8" x2="12" y2="12"/>
                        <line x1="12" y1="16" x2="12.01" y2="16"/>
                      </svg>
                      <p className="font-poppins text-xs text-red-600 font-medium leading-snug">
                        {apiError}
                      </p>
                    </div>
                  )}

                  {/* Name + Email row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name"
                             className="font-poppins text-xs font-bold text-coffee-400
                                        uppercase tracking-widest">
                        Your Name <span className="text-red-400">*</span>
                      </label>
                      <input id="name" name="name" type="text"
                             value={form.name} onChange={handleChange}
                             placeholder="Rahul Sharma"
                             className={inputClass("name")} />
                      {errors.name && (
                        <p className="font-poppins text-xs text-red-500">{errors.name}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email"
                             className="font-poppins text-xs font-bold text-coffee-400
                                        uppercase tracking-widest">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input id="email" name="email" type="email"
                             value={form.email} onChange={handleChange}
                             placeholder="rahul@example.com"
                             className={inputClass("email")} />
                      {errors.email && (
                        <p className="font-poppins text-xs text-red-500">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Phone + Subject row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone"
                             className="font-poppins text-xs font-bold text-coffee-400
                                        uppercase tracking-widest">
                        Phone Number
                        <span className="text-coffee-100 font-normal normal-case
                                         tracking-normal ml-1">(optional)</span>
                      </label>
                      <input id="phone" name="phone" type="tel"
                             value={form.phone} onChange={handleChange}
                             placeholder="+91 98765 43210"
                             className={inputClass("phone")} />
                      {errors.phone && (
                        <p className="font-poppins text-xs text-red-500">{errors.phone}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="subject"
                             className="font-poppins text-xs font-bold text-coffee-400
                                        uppercase tracking-widest">
                        Subject <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <select id="subject" name="subject"
                                value={form.subject} onChange={handleChange}
                                className={`${inputClass("subject")} appearance-none cursor-pointer pr-10`}>
                          <option value="">Select a subject…</option>
                          {SUBJECTS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             strokeWidth="2.5"
                             className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4
                                        text-coffee-200 pointer-events-none">
                          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      {errors.subject && (
                        <p className="font-poppins text-xs text-red-500">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message"
                           className="font-poppins text-xs font-bold text-coffee-400
                                      uppercase tracking-widest">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea id="message" name="message" rows={5}
                              value={form.message} onChange={handleChange}
                              placeholder="Tell us how we can help…"
                              className={`${inputClass("message")} resize-none`} />
                    {errors.message && (
                      <p className="font-poppins text-xs text-red-500">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <button type="submit" disabled={loading}
                          className="btn-primary justify-center w-full sm:w-auto sm:self-start
                                     disabled:opacity-70 disabled:cursor-not-allowed
                                     disabled:hover:translate-y-0">
                    {loading ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10"
                                  stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             strokeWidth="2" className="w-4 h-4">
                          <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"
                                strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
