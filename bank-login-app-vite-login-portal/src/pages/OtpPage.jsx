import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import PortalShell from "../components/PortalShell.jsx";
import PortalHeaderAuth from "../components/PortalHeaderAuth.jsx";

const CORRECT_OTP = "123456";

export default function OtpPage({ user, onVerified, onLogout }) {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [errorText, setErrorText] = useState("");

  if (!user) return <Navigate to="/" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = otp.trim();

    if (!/^\d{6}$/.test(v)) {
      setErrorText("Enter a valid 6-digit OTP.");
      return;
    }

    if (v !== CORRECT_OTP) {
      setErrorText("Invalid OTP. Try 123456 (demo).");
      return;
    }

    setErrorText("");
    if (typeof onVerified === "function") onVerified();
    navigate("/dashboard", { replace: true });
  };

  return (
    <PortalShell
      header={<PortalHeaderAuth user={user} onLogout={onLogout} />}
      breadcrumb="Home / Digital Banking / OTP Verification"
      title="OTP Verification"
      subtitle="For your security, confirm the 6-digit OTP sent to your registered mobile number."
      bullets={[
        "Session protected with OTP",
        "Role-based portal access",
        "Secure KYC + document upload",
      ]}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Verify OTP</h2>
            <p className="mt-1 text-sm text-slate-600">
              Demo OTP: <span className="font-semibold text-slate-800">123456</span>
            </p>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-slate-500">Logged in as</div>
            <div className="text-sm font-semibold text-slate-900">
              {user?.fullName || user?.username}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">OTP (6 digits)</label>
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              inputMode="numeric"
              maxLength={6}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm tracking-widest outline-none focus:ring-2 focus:ring-indigo-500/30"
              placeholder="••••••"
            />
          </div>

          {errorText ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {errorText}
            </div>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
          >
            Verify & Continue
          </button>

          <div className="text-[11px] text-slate-500">
            By continuing, you agree to secure usage guidelines and session policies.
          </div>
        </form>
      </div>
    </PortalShell>
  );
}
