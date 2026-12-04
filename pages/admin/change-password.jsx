import { useState } from "react";
import { useRouter } from "next/router";
import AdminLayout from "@/components/admin/AdminLayout";
import { useAdmin } from "@/context/AdminContext";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/* ── Eye icon helpers ─────────────────────────────────────────────────────── */
function EyeOpen() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  );
}
function EyeOff() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

/* ── Password field with show/hide toggle ─────────────────────────────────── */
function PasswordField({ id, label, value, onChange, placeholder, disabled }) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-coffee-500 font-poppins">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="new-password"
          className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-white
                     font-poppins text-sm text-coffee-500 placeholder-gray-300
                     focus:outline-none focus:ring-2 focus:ring-coffee-500/30 focus:border-coffee-500
                     disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          disabled={disabled}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400
                     hover:text-coffee-500 transition-colors disabled:opacity-40"
        >
          {show ? <EyeOff /> : <EyeOpen />}
        </button>
      </div>
    </div>
  );
}

/* ── Main page ────────────────────────────────────────────────────────────── */
export default function ChangePasswordPage() {
  const router = useRouter();
  const { logout } = useAdmin();

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading]   = useState(false);
  const [error,   setError]     = useState("");
  const [success, setSuccess]   = useState("");

  const set = (field) => (e) => {
    setError("");
    setSuccess("");
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  /* ── Client-side validation before hitting the API ──────────────────────── */
  const validate = () => {
    if (!form.currentPassword || !form.newPassword || !form.confirmPassword)
      return "All fields are required.";
    if (form.newPassword.length < 8)
      return "New password must be at least 8 characters.";
    if (form.newPassword !== form.confirmPassword)
      return "New password and confirm password do not match.";
    if (form.currentPassword === form.newPassword)
      return "New password must be different from the current password.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clientError = validate();
    if (clientError) { setError(clientError); return; }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${API}/api/admin/change-password`, {
        method:      "PUT",
        credentials: "include",          // send the HttpOnly auth cookie
        headers:     { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: form.currentPassword,
          newPassword:     form.newPassword,
          confirmPassword: form.confirmPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Something went wrong. Please try again.");
        return;
      }

      /* ── Success: cookie is already cleared by the server ───────────────── */
      setSuccess("Password updated! Redirecting to login…");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });

      // Clear client-side admin state then redirect to login
      setTimeout(() => {
        logout();                           // clears AdminContext state
        router.replace("/admin/login");
      }, 1800);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ── Strength indicator ─────────────────────────────────────────────────── */
  const strength = (() => {
    const p = form.newPassword;
    if (!p) return null;
    let score = 0;
    if (p.length >= 8)  score++;
    if (p.length >= 12) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (score <= 1) return { label: "Weak",   color: "bg-red-400",    width: "w-1/4" };
    if (score <= 2) return { label: "Fair",   color: "bg-yellow-400", width: "w-2/4" };
    if (score <= 3) return { label: "Good",   color: "bg-blue-400",   width: "w-3/4" };
    return              { label: "Strong", color: "bg-green-500",  width: "w-full" };
  })();

  return (
    <AdminLayout title="Change Password">
      <div className="max-w-lg mx-auto">

        {/* ── Page header ─────────────────────────────────────────────────── */}
        <div className="mb-8">
          <h2 className="font-playfair font-bold text-2xl text-coffee-500">Change Password</h2>
          <p className="mt-1 font-poppins text-sm text-gray-400">
            Update your admin account password. You will be signed out after a successful change.
          </p>
        </div>

        {/* ── Card ────────────────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

            <PasswordField
              id="currentPassword"
              label="Current Password"
              value={form.currentPassword}
              onChange={set("currentPassword")}
              placeholder="Enter your current password"
              disabled={loading}
            />

            <div className="flex flex-col gap-1.5">
              <PasswordField
                id="newPassword"
                label="New Password"
                value={form.newPassword}
                onChange={set("newPassword")}
                placeholder="At least 8 characters"
                disabled={loading}
              />
              {/* Strength bar */}
              {strength && (
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-300
                                    ${strength.color} ${strength.width}`} />
                  </div>
                  <span className={`text-xs font-semibold font-poppins
                                    ${strength.color.replace("bg-", "text-")}`}>
                    {strength.label}
                  </span>
                </div>
              )}
            </div>

            <PasswordField
              id="confirmPassword"
              label="Confirm New Password"
              value={form.confirmPassword}
              onChange={set("confirmPassword")}
              placeholder="Re-enter your new password"
              disabled={loading}
            />

            {/* ── Error / success feedback ─────────────────────────────── */}
            {error && (
              <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl
                              bg-red-50 border border-red-100">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="w-4 h-4 text-red-500 mt-0.5 shrink-0"
                     strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <p className="font-poppins text-sm text-red-600">{error}</p>
              </div>
            )}
            {success && (
              <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl
                              bg-green-50 border border-green-100">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="w-4 h-4 text-green-600 mt-0.5 shrink-0"
                     strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <p className="font-poppins text-sm text-green-700">{success}</p>
              </div>
            )}

            {/* ── Submit ──────────────────────────────────────────────── */}
            <button
              type="submit"
              disabled={loading}
              className="mt-1 w-full py-3 px-6 rounded-xl bg-coffee-500 text-cream-100
                         font-poppins font-semibold text-sm
                         hover:bg-coffee-600 active:scale-[0.98]
                         disabled:opacity-60 disabled:cursor-not-allowed
                         transition-all duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-cream-100/30 border-t-cream-100
                                  rounded-full animate-spin" />
                  Updating…
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                       className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                  Update Password
                </>
              )}
            </button>
          </form>
        </div>

        {/* ── Info note ───────────────────────────────────────────────────── */}
        <p className="mt-5 text-center font-poppins text-xs text-gray-400">
          After updating, your current session will be invalidated and you will need
          to sign in again with the new password.
        </p>
      </div>
    </AdminLayout>
  );
}
