import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import AdminLayout from "@/components/admin/AdminLayout";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const STATUS_STYLES = {
  unread:  "bg-red-100 text-red-700 border-red-200",
  read:    "bg-blue-100 text-blue-700 border-blue-200",
  replied: "bg-green-100 text-green-700 border-green-200",
};

function fmt(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function MessageDetail() {
  const router    = useRouter();
  const { id }    = router.query;

  const [msg,          setMsg]          = useState(null);
  const [loadingMsg,   setLoadingMsg]   = useState(true);
  const [fetchError,   setFetchError]   = useState("");

  const [reply,        setReply]        = useState("");
  const [replyError,   setReplyError]   = useState("");
  const [sending,      setSending]      = useState(false);
  const [replyResult,  setReplyResult]  = useState(null);  // { emailSent, message }

  const [showReplyForm, setShowReplyForm] = useState(false);

  /* ── Fetch message ── */
  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoadingMsg(true);
      setFetchError("");
      try {
        const res  = await fetch(`${API}/api/contact/${id}`, { credentials: "include" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Message not found");
        setMsg(data.data);
        if (data.data.adminReply) {
          setReply(data.data.adminReply);
        }
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setLoadingMsg(false);
      }
    };
    load();
  }, [id]);

  /* ── Update status ── */
  const handleStatus = async (status) => {
    const tid = toast.loading(`Marking as ${status}…`);
    try {
      const res  = await fetch(`${API}/api/contact/${id}/status`, {
        method:  "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
      setMsg(data.data);
      toast.success(`Marked as ${status}`, { id: tid });
    } catch (err) {
      toast.error(err.message, { id: tid });
    }
  };

  /* ── Send reply ── */
  const handleReply = async (e) => {
    e.preventDefault();
    if (!reply.trim()) { setReplyError("Reply cannot be empty."); return; }
    if (reply.trim().length < 5) { setReplyError("Reply must be at least 5 characters."); return; }
    setReplyError("");

    setSending(true);
    const tid = toast.loading("Saving reply…");
    try {
      const res  = await fetch(`${API}/api/contact/${id}/reply`, {
        method:  "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ reply }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Reply failed");
      setMsg(data.data);
      setReplyResult({ emailSent: data.emailSent, message: data.message });
      setShowReplyForm(false);
      toast.success("Reply saved", { id: tid });
    } catch (err) {
      toast.error(err.message, { id: tid });
    } finally {
      setSending(false);
    }
  };

  /* ── Delete ── */
  const handleDelete = async () => {
    if (!confirm("Delete this message? This cannot be undone.")) return;
    const tid = toast.loading("Deleting…");
    try {
      const res  = await fetch(`${API}/api/contact/${id}`, {
        method: "DELETE", credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Delete failed");
      toast.success("Message deleted", { id: tid });
      router.replace("/admin/messages");
    } catch (err) {
      toast.error(err.message, { id: tid });
    }
  };

  if (loadingMsg) {
    return (
      <AdminLayout title="Message">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-gray-100
                        shadow-sm p-8 animate-pulse h-96" />
      </AdminLayout>
    );
  }

  if (fetchError) {
    return (
      <AdminLayout title="Message">
        <div className="max-w-2xl mx-auto bg-red-50 border border-red-200
                        rounded-2xl p-6 text-center">
          <p className="font-poppins font-semibold text-red-700 mb-4">{fetchError}</p>
          <Link href="/admin/messages"
                className="font-poppins text-sm font-semibold text-coffee-500
                           hover:underline">← Back to Messages</Link>
        </div>
      </AdminLayout>
    );
  }

  return (
    <>
      <Head>
        <title>Message — Bite Cafe Admin</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <AdminLayout title="Message Detail">
        <div className="max-w-2xl mx-auto">

          {/* Back + Delete row */}
          <div className="flex items-center justify-between mb-6">
            <Link href="/admin/messages"
                  className="flex items-center gap-2 font-poppins text-sm font-semibold
                             text-gray-400 hover:text-coffee-500 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              All Messages
            </Link>
            <button onClick={handleDelete}
                    className="flex items-center gap-1.5 font-poppins text-xs font-semibold
                               text-red-500 hover:text-red-700 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"/>
              </svg>
              Delete
            </button>
          </div>

          {/* ── Message card ── */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm
                          overflow-hidden mb-5">

            {/* Header */}
            <div className="bg-gray-50 border-b border-gray-100 px-6 py-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-playfair font-bold text-xl text-coffee-500 leading-tight">
                    {msg.subject}
                  </h2>
                  <p className="font-poppins text-sm text-gray-500 mt-1">
                    From <strong>{msg.name}</strong> · {msg.email}
                  </p>
                  <p className="font-poppins text-xs text-gray-400 mt-0.5">
                    Received: {fmt(msg.createdAt)}
                  </p>
                </div>
                <span className={`font-poppins text-xs font-bold px-3 py-1 rounded-full border
                                 ${STATUS_STYLES[msg.status]}`}>
                  {msg.status.charAt(0).toUpperCase() + msg.status.slice(1)}
                </span>
              </div>
            </div>

            {/* Message body */}
            <div className="px-6 py-5">
              <p className="font-poppins text-sm text-coffee-300 leading-relaxed whitespace-pre-wrap">
                {msg.message}
              </p>
            </div>

            {/* Status buttons */}
            {msg.status !== "replied" && (
              <div className="px-6 pb-5 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                <p className="font-poppins text-xs font-semibold text-gray-400
                              uppercase tracking-widest w-full mb-1">Change Status</p>
                {["unread", "read"].filter((s) => s !== msg.status).map((s) => (
                  <button key={s} onClick={() => handleStatus(s)}
                          className="font-poppins text-xs font-semibold px-4 py-2 rounded-full
                                     border-2 border-gray-200 text-coffee-400
                                     hover:border-coffee-500 hover:text-coffee-500
                                     transition-all duration-200">
                    Mark as {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Existing reply (if any) ── */}
          {msg.adminReply && (
            <div className="bg-green-50 border border-green-200 rounded-2xl px-6 py-5 mb-5">
              <div className="flex items-center gap-2 mb-3">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-green-600">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p className="font-poppins text-xs font-bold text-green-700 uppercase tracking-widest">
                  Admin Reply · {fmt(msg.repliedAt)}
                </p>
              </div>
              <p className="font-poppins text-sm text-green-900 leading-relaxed whitespace-pre-wrap">
                {msg.adminReply}
              </p>
              {/* Show email status if available */}
              {replyResult && (
                <div className={`mt-3 font-poppins text-xs font-semibold
                                 ${replyResult.emailSent ? "text-green-700" : "text-amber-700"}`}>
                  {replyResult.emailSent ? "✅ Customer was emailed" : "⚠️ " + replyResult.message}
                </div>
              )}
            </div>
          )}

          {/* ── Reply form ── */}
          {!showReplyForm ? (
            <button onClick={() => setShowReplyForm(true)}
                    className="w-full flex items-center justify-center gap-2
                               bg-coffee-500 text-cream-100 font-poppins font-semibold
                               text-sm py-3.5 rounded-xl hover:bg-caramel
                               transition-colors duration-200">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                   className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 17 4 12 9 7"/>
                <path d="M20 18v-2a4 4 0 00-4-4H4"/>
              </svg>
              {msg.adminReply ? "Edit Reply" : "Reply to this Message"}
            </button>
          ) : (
            <form onSubmit={handleReply} noValidate
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-playfair font-bold text-lg text-coffee-500 mb-1">
                {msg.adminReply ? "Edit Reply" : "Write a Reply"}
              </h3>
              <p className="font-poppins text-xs text-gray-400 mb-4">
                Replying to <strong>{msg.name}</strong> ({msg.email})
              </p>

              {/* Email service note — honest, never fake */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-4
                              flex items-start gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" strokeLinecap="round">
                  <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                </svg>
                <p className="font-poppins text-xs text-amber-700">
                  The reply is always saved in the database.
                  {" "}Email delivery depends on whether EMAIL_HOST, EMAIL_USER and EMAIL_PASS
                  are configured in backend .env.
                </p>
              </div>

              <div className="flex flex-col gap-1.5 mb-4">
                <label className="font-poppins text-xs font-bold text-coffee-400
                                  uppercase tracking-widest">
                  Your Reply <span className="text-red-400">*</span>
                </label>
                <textarea rows={6} value={reply}
                          onChange={(e) => { setReply(e.target.value); setReplyError(""); }}
                          placeholder="Write your reply here…"
                          className={`w-full bg-white border rounded-xl px-4 py-3 font-poppins
                                      text-sm text-coffee-500 placeholder:text-gray-300
                                      outline-none resize-none transition-all duration-200
                                      focus:ring-2 focus:ring-caramel/30 focus:border-caramel
                                      ${replyError ? "border-red-300 bg-red-50/40" : "border-gray-200"}`}
                />
                {replyError && (
                  <p className="font-poppins text-xs text-red-500">{replyError}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button type="submit" disabled={sending}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2
                                   bg-coffee-500 text-cream-100 font-poppins font-semibold
                                   text-sm px-8 py-3 rounded-xl hover:bg-caramel
                                   transition-colors duration-200 disabled:opacity-60
                                   disabled:cursor-not-allowed">
                  {sending ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10"
                                stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Saving…
                    </>
                  ) : "Send Reply"}
                </button>
                <button type="button" onClick={() => { setShowReplyForm(false); setReplyError(""); }}
                        className="flex-1 sm:flex-none font-poppins font-semibold text-sm
                                   px-8 py-3 rounded-xl border-2 border-gray-200 text-gray-500
                                   hover:border-gray-300 hover:text-coffee-500 transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          )}

        </div>
      </AdminLayout>
    </>
  );
}
