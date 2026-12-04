import { useState } from "react";

const contactInfo = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Find Us",
    value: "12A, Connaught Place\nNew Delhi – 110001, India",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.14 1.2a2 2 0 012-2.19h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.09 6.09l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
              strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Call Us",
    value: "+91 98765 43210\nMon – Sun, 8am – 10pm",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
              strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="22,6 12,13 2,6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Email Us",
    value: "hello@bitecafe.in\nWe reply within 24 hours",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" strokeLinecap="round"/>
        <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Opening Hours",
    value: "Mon – Fri: 8:00am – 10:00pm\nSat – Sun: 8:00am – 11:00pm",
  },
];

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm]       = useState(initialForm);
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required.";
    if (!form.email.trim())   e.email   = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (apiError) setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    setLoading(true);
    setApiError("");

    try {
      const res  = await fetch(`${API}/api/contact`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        // Backend may return field-level errors
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message || "Failed to send message. Please try again.");
      }

      // Real success — message saved in MongoDB
      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      {/* Dot-grid background */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #3B2416 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="max-w-7xl mx-auto relative">

        {/* ── Header ── */}
        <div className="text-center mb-14">
          <p className="section-tag mb-3">Get In Touch</p>
          <h2 className="section-title mb-4">
            Visit Us or <span className="text-gradient italic">Say Hello</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Whether you have a question, a catering enquiry, or just want to say hi —
            we'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">

          {/* ── Left: Info cards ── */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactInfo.map(({ icon, label, value }) => (
              <div
                key={label}
                className="flex gap-4 p-5 bg-cream-50 rounded-2xl border border-cream-200
                           hover:border-coffee-100 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-11 h-11 bg-coffee-400 group-hover:bg-coffee-500 rounded-xl
                                flex items-center justify-center text-cream-50 shrink-0
                                transition-colors duration-200 shadow-md shadow-coffee-400/20">
                  {icon}
                </div>
                <div>
                  <p className="font-poppins font-bold text-xs text-mocha uppercase tracking-widest mb-1">
                    {label}
                  </p>
                  {value.split("\n").map((line, i) => (
                    <p key={i} className="font-poppins text-coffee-300 text-sm leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Social icons */}
            <div className="p-5 bg-cream-50 rounded-2xl border border-cream-200">
              <p className="font-poppins font-bold text-xs text-mocha uppercase tracking-widest mb-4">
                Follow Us
              </p>
              <div className="flex gap-3">
                {[
                  { name: "Instagram", path: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 2h11A4.5 4.5 0 0122 6.5v11a4.5 4.5 0 01-4.5 4.5h-11A4.5 4.5 0 012 17.5v-11A4.5 4.5 0 016.5 2z" },
                  { name: "Facebook",  path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                  { name: "Twitter",   path: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
                ].map(({ name, path }) => (
                  <button
                    key={name}
                    aria-label={name}
                    className="w-10 h-10 bg-white border border-cream-200 rounded-xl
                               flex items-center justify-center text-coffee-300
                               hover:bg-coffee-400 hover:text-cream-50 hover:border-coffee-400
                               transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                         strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d={path}/>
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="lg:col-span-3 bg-cream-50 rounded-3xl p-5 sm:p-8 border border-cream-200
                          shadow-sm relative overflow-hidden">
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-coffee-100/20 rounded-full
                            -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            {submitted ? (
              /* ── Success state ── */
              <div className="flex flex-col items-center justify-center h-full gap-5 py-12 text-center relative z-10">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                       className="w-10 h-10 text-green-500">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-2xl text-coffee-500 mb-2">
                    Message Sent!
                  </h3>
                  <p className="font-poppins text-coffee-200 text-sm leading-relaxed">
                    Thanks for reaching out. We'll get back to you within 24 hours.<br/>
                    Come in for a coffee while you wait! ☕
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline mt-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-5" noValidate>
                <div>
                  <h3 className="font-playfair font-bold text-2xl text-coffee-500 mb-1">
                    Send a Message
                  </h3>
                  <p className="font-poppins text-coffee-200 text-sm">
                    Fill in the form and we'll be in touch shortly.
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

                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { id: "name",  label: "Your Name",  type: "text",  placeholder: "Jane Smith" },
                    { id: "email", label: "Email Address", type: "email", placeholder: "jane@example.com" },
                  ].map(({ id, label, type, placeholder }) => (
                    <div key={id} className="flex flex-col gap-1.5">
                      <label htmlFor={id}
                             className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                        {label}
                      </label>
                      <input
                        id={id}
                        name={id}
                        type={type}
                        value={form[id]}
                        onChange={handleChange}
                        placeholder={placeholder}
                        className={`w-full bg-white border rounded-xl px-4 py-3 font-poppins text-sm
                                   text-coffee-500 placeholder:text-coffee-100 outline-none
                                   transition-all duration-200
                                   focus:ring-2 focus:ring-coffee-200 focus:border-coffee-300
                                   ${errors[id] ? "border-red-300 bg-red-50/40" : "border-cream-200"}`}
                      />
                      {errors[id] && (
                        <p className="font-poppins text-xs text-red-500">{errors[id]}</p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject"
                         className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Reservation, catering, feedback…"
                    className={`w-full bg-white border rounded-xl px-4 py-3 font-poppins text-sm
                               text-coffee-500 placeholder:text-coffee-100 outline-none
                               transition-all duration-200
                               focus:ring-2 focus:ring-coffee-200 focus:border-coffee-300
                               ${errors.subject ? "border-red-300 bg-red-50/40" : "border-cream-200"}`}
                  />
                  {errors.subject && (
                    <p className="font-poppins text-xs text-red-500">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message"
                         className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help…"
                    className={`w-full bg-white border rounded-xl px-4 py-3 font-poppins text-sm
                               text-coffee-500 placeholder:text-coffee-100 outline-none resize-none
                               transition-all duration-200
                               focus:ring-2 focus:ring-coffee-200 focus:border-coffee-300
                               ${errors.message ? "border-red-300 bg-red-50/40" : "border-cream-200"}`}
                  />
                  {errors.message && (
                    <p className="font-poppins text-xs text-red-500">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary justify-center w-full sm:w-auto sm:self-start
                             disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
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
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                           className="w-4 h-4">
                        <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
