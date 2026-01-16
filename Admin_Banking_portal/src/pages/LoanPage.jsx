// src/pages/LoanPage.jsx
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PortalShell from "../components/PortalShell";
import PortalHeaderAuth from "../components/PortalHeaderAuth";

export default function LoanPage({ user, onLogout }) {
  const navigate = useNavigate();

  const loanTypes = useMemo(
    () => ["Personal Loan", "Home Loan", "Auto Loan", "Education Loan"],
    []
  );

  const [form, setForm] = useState({
    loanType: "Personal Loan",
    amount: "",
    tenureMonths: "12",
    monthlyIncome: "",
    employerType: "Salaried",
    mobile: "",
    email: "",
    consent: false,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const validate = () => {
    if (!form.amount || Number(form.amount) <= 0) return "Enter a valid loan amount.";
    if (!form.monthlyIncome || Number(form.monthlyIncome) <= 0) return "Enter your monthly income.";
    if (!/^\d{10}$/.test(form.mobile)) return "Enter a valid 10-digit mobile number.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Enter a valid email address.";
    if (!form.consent) return "Please accept the consent to proceed.";
    return "";
  };

  const submit = (e) => {
    e.preventDefault();
    setSuccess("");
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }
    setError("");

    const payload = {
      ...form,
      createdAt: new Date().toISOString(),
      user: user?.username || "",
      role: user?.role || "",
      status: "Submitted",
      ref: "LN-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    };

    const key = "ntb_loan_requests";
    const prev = JSON.parse(localStorage.getItem(key) || "[]");
    localStorage.setItem(key, JSON.stringify([payload, ...prev]));

    setSuccess(`Loan request submitted. Reference: ${payload.ref}`);
    setTimeout(() => navigate("/dashboard"), 900);
  };

  return (
    <PortalShell
      header={<PortalHeaderAuth user={user} onLogout={onLogout} />}
      breadcrumb="Home / Digital Banking / Online Services / Loan Application"
      title="Apply for a loan"
      subtitle="Submit a quick loan request. Our team will review and update the status in your dashboard."
      bullets={[
        "Instant submission",
        "Secure session • OTP verified",
        "Track status on dashboard",
      ]}
    >
      <div className="px-6 sm:px-8 py-6 bg-gradient-to-r from-indigo-700 to-sky-600 text-white">
        <div className="text-sm font-semibold">Loan Application</div>
        <div className="text-white/85 text-xs mt-1">A few details to get started</div>
      </div>

      <div className="px-6 sm:px-8 py-6">
        {error ? (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        ) : null}
        {success ? (
          <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </div>
        ) : null}

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Loan type
            </label>
            <select
              value={form.loanType}
              onChange={(e) => set("loanType", e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
            >
              {loanTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Loan amount (₹) *
              </label>
              <input
                value={form.amount}
                onChange={(e) => set("amount", e.target.value.replace(/[^\d]/g, ""))}
                placeholder="e.g. 500000"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tenure (months)
              </label>
              <select
                value={form.tenureMonths}
                onChange={(e) => set("tenureMonths", e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              >
                {["12", "24", "36", "48", "60", "72", "84", "120", "180", "240"].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Monthly income (₹) *
              </label>
              <input
                value={form.monthlyIncome}
                onChange={(e) => set("monthlyIncome", e.target.value.replace(/[^\d]/g, ""))}
                placeholder="e.g. 80000"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Employment type
              </label>
              <select
                value={form.employerType}
                onChange={(e) => set("employerType", e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              >
                {["Salaried", "Self-employed", "Student", "Retired"].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile (10 digits) *
              </label>
              <input
                value={form.mobile}
                onChange={(e) => set("mobile", e.target.value.replace(/[^\d]/g, "").slice(0, 10))}
                placeholder="e.g. 9876543210"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email *
              </label>
              <input
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="e.g. name@example.com"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>

          <label className="flex items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => set("consent", e.target.checked)}
              className="mt-1"
            />
            <span>
              I consent to be contacted by NovaTrust Bank for this loan request and agree to the
              terms for data processing.
            </span>
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-indigo-700 to-sky-600 text-white font-semibold py-3 hover:opacity-95 transition"
          >
            Submit Loan Request
          </button>
        </form>
      </div>
    </PortalShell>
  );
}
