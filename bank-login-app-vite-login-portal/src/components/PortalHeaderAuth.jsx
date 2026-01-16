// src/components/PortalHeaderAuth.jsx
import { Link, useLocation } from "react-router-dom";
import { useMemo, useState } from "react";

/**
 * Authenticated portal header (keeps same UI concept as Login/OTP).
 * Shows module navigation after login.
 */
export default function PortalHeaderAuth({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const topLinks = useMemo(
    () => ["Personal", "Corporate", "Digital", "Business", "Agri & Micro"],
    []
  );

  const subLinks = useMemo(
    () => [
      { label: "Dashboard", to: "/dashboard" },
      { label: "KYC Application", to: "/application" },
      { label: "Loan Application", to: "/loan" },
      { label: "Support", to: "/support" },
      { label: "ATM Near You", to: "/atm" },
    ],
    []
  );

  const isActive = (to) => (pathname === to ? "text-white" : "text-white/85 hover:text-white");

  return (
    <header className="w-full">
      {/* Top white bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-600 to-fuchsia-600 flex items-center justify-center text-white font-bold">
              N
            </div>
            <div className="leading-tight">
              <div className="text-lg font-extrabold text-slate-900 tracking-tight">
                NovaTrust Bank
              </div>
              <div className="text-[11px] text-slate-500">Online Services Portal</div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-sm text-slate-700">
            {topLinks.map((t) => (
              <a key={t} href="#" className="hover:text-slate-900">
                {t}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="h-10 w-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 grid place-items-center"
              title="Help"
            >
              ?
            </button>
            <button
              type="button"
              className="h-10 w-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 grid place-items-center"
              title="Alerts"
            >
              🔔
            </button>

            {/* User menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen((s) => !s)}
                className="h-10 px-4 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold flex items-center gap-2"
              >
                {user?.role ? user.role.toUpperCase() : "User"}
                <span className="text-white/80">▾</span>
              </button>

              {open ? (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-slate-100">
                    <div className="text-xs text-slate-500">Signed in as</div>
                    <div className="text-sm font-semibold text-slate-900">
                      {user?.username || "user"}
                    </div>
                  </div>
                  <div className="p-2">
                    <Link
                      to="/dashboard"
                      className="block px-3 py-2 rounded-xl hover:bg-slate-50 text-sm text-slate-700"
                      onClick={() => setOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onLogout?.();
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 text-sm text-rose-700"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Second colored bar */}
      <div className="bg-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center gap-6 text-sm">
          {subLinks.map((l) => (
            <Link key={l.to} to={l.to} className={isActive(l.to)}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
