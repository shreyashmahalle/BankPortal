import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PortalHeader from "../components/PortalHeader.jsx";
import PortalShell from "../components/PortalShell.jsx";

// 4 demo banking users
const USERS = [
  { username: "maker", password: "password", fullName: "Branch Manager" },
  { username: "checker", password: "password", fullName: "Operations Checker" },
  { username: "auditor", password: "password", fullName: "Internal Auditor" },
  { username: "admin", password: "password", fullName: "System Admin" },
];

export default function LoginPage({ onLogin }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorText, setErrorText] = useState("");

  const helperUsers = useMemo(() => USERS.map((u) => u.username).join(", "), []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const u = username.trim().toLowerCase();
    const p = password;

    if (!u || !p) {
      setErrorText("Username and password are required.");
      return;
    }

    const foundUser = USERS.find((user) => user.username === u && user.password === p);

    if (foundUser) {
      setErrorText("");
      if (typeof onLogin === "function") onLogin(foundUser);
      navigate("/otp");
    } else {
      setErrorText("Invalid username or password.");
    }
  };

  return (
    <PortalShell
      header={<PortalHeader />}
      breadcrumb="Home / Digital Banking / Online Services"
      title="Secure sign‑in"
      subtitle="Access your NovaTrust Bank portal with OTP protection and role‑based access."
      bullets={["OTP protected secure session", "Role‑based access", "Paperless KYC + uploads"]}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Welcome to Internet Banking
              </h2>
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                You are logging into a secure site
              </span>
            </div>
          </div>

          <button
            type="button"
            className="hidden sm:inline-flex items-center rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition"
            onClick={() => alert("Demo: Registration flow not implemented")}
          >
            Register Online
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">User Name</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
              placeholder="maker / checker / auditor / admin"
              autoComplete="username"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
              placeholder="password"
              autoComplete="current-password"
            />
          </div>

          {errorText ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {errorText}
            </div>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-700 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-800 transition shadow-sm"
          >
            Login
          </button>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <button
              type="button"
              className="hover:text-slate-700"
              onClick={() => alert("Demo: Forgot password flow not implemented")}
            >
              Forgot Password?
            </button>
            <button
              type="button"
              className="hover:text-slate-700"
              onClick={() => alert("Demo: Enable Login ID flow not implemented")}
            >
              Enable Login ID
            </button>
          </div>

          <div className="sm:hidden pt-2 text-[11px] text-slate-600">
            Demo users: <span className="font-semibold">{helperUsers}</span> • Password:{" "}
            <span className="font-semibold">password</span>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-xs font-semibold text-slate-700">Demo credentials</div>
            <div className="mt-1 text-sm text-slate-600">
              Users: <span className="font-semibold text-slate-900">{helperUsers}</span>
            </div>
            <div className="text-sm text-slate-600">
              Password: <span className="font-semibold text-slate-900">password</span>
            </div>
            <div className="mt-3 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[12px] text-amber-800">
              Warning: Don&apos;t tick “remember” on public/shared computers.
            </div>
          </div>
        </form>
      </div>
    </PortalShell>
  );
}
