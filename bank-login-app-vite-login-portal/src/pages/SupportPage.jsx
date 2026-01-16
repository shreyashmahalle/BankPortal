// src/pages/SupportPage.jsx
import { useMemo, useState } from "react";
import PortalShell from "../components/PortalShell";
import PortalHeaderAuth from "../components/PortalHeaderAuth";

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className="w-full px-5 py-4 flex items-center justify-between text-left"
      >
        <div className="font-semibold text-slate-900">{q}</div>
        <div className="text-slate-500 text-xl">{open ? "–" : "+"}</div>
      </button>
      {open ? (
        <div className="px-5 pb-5 text-sm text-slate-600">{a}</div>
      ) : null}
    </div>
  );
}

export default function SupportPage({ user, onLogout }) {
  const faqs = useMemo(
    () => [
      {
        q: "How do I track my KYC / application status?",
        a: "After submitting, go to Dashboard to view your saved applications and their current status.",
      },
      {
        q: "Why am I not able to proceed after login?",
        a: "You must complete OTP verification to start or resume an application journey.",
      },
      {
        q: "What document formats are supported?",
        a: "Upload clear images/PDFs as per the upload screen instructions (PAN/Aadhaar/POA).",
      },
    ],
    []
  );

  const [ticket, setTicket] = useState({
    category: "Application",
    subject: "",
    message: "",
    mobile: "",
    email: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const set = (k, v) => setTicket((s) => ({ ...s, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    setSuccess("");

    if (!ticket.subject || ticket.subject.trim().length < 5) {
      setError("Please enter a subject (min 5 characters).");
      return;
    }
    if (!ticket.message || ticket.message.trim().length < 10) {
      setError("Please enter your message (min 10 characters).");
      return;
    }
    if (!/^\d{10}$/.test(ticket.mobile)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(ticket.email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");

    const payload = {
      ...ticket,
      createdAt: new Date().toISOString(),
      user: user?.username || "",
      role: user?.role || "",
      id: "TCK-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      status: "Open",
    };

    const key = "ntb_support_tickets";
    const prev = JSON.parse(localStorage.getItem(key) || "[]");
    localStorage.setItem(key, JSON.stringify([payload, ...prev]));

    setSuccess(`Ticket created successfully. Ticket ID: ${payload.id}`);
    setTicket({ category: "Application", subject: "", message: "", mobile: "", email: "" });
  };

  return (
    <PortalShell
      header={<PortalHeaderAuth user={user} onLogout={onLogout} />}
      breadcrumb="Home / Digital Banking / Online Services / Support"
      title="Support"
      subtitle="Raise a request for help with onboarding, document upload or application tracking."
      bullets={["Create support ticket", "FAQ available", "Secure session"]}
    >
      <div className="px-6 sm:px-8 py-6 bg-gradient-to-r from-indigo-700 to-sky-600 text-white">
        <div className="text-sm font-semibold">Raise a Support Ticket</div>
        <div className="text-white/85 text-xs mt-1">We usually respond within 1 business day</div>
      </div>

      <div className="px-6 sm:px-8 py-6 space-y-6">
        {error ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        ) : null}
        {success ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </div>
        ) : null}

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Category
            </label>
            <select
              value={ticket.category}
              onChange={(e) => set("category", e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
            >
              {["Application", "Document Upload", "OTP / Login", "Loan", "Other"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Subject *
            </label>
            <input
              value={ticket.subject}
              onChange={(e) => set("subject", e.target.value)}
              placeholder="e.g. Unable to upload PAN"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Message *
            </label>
            <textarea
              value={ticket.message}
              onChange={(e) => set("message", e.target.value)}
              rows={4}
              placeholder="Describe the issue you are facing…"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile *
              </label>
              <input
                value={ticket.mobile}
                onChange={(e) => set("mobile", e.target.value.replace(/[^\d]/g, "").slice(0, 10))}
                placeholder="10-digit mobile"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email *
              </label>
              <input
                value={ticket.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-indigo-700 to-sky-600 text-white font-semibold py-3 hover:opacity-95 transition"
          >
            Create Ticket
          </button>
        </form>

        <div className="pt-2">
          <div className="text-sm font-semibold text-slate-900 mb-3">Frequently asked questions</div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
