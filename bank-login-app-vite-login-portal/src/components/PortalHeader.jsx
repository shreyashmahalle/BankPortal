import { useMemo, useState } from "react";

/**
 * Marketing-style banking header inspired by real bank portals (concept-only).
 * Used only on the Login/Landing page.
 */
export default function PortalHeader() {
  const [open, setOpen] = useState(false);

  const topLinks = useMemo(
    () => [
      "Personal",
      "Corporate",
      "Digital",
      "Business",
      "Agri & Micro",
    ],
    []
  );

  const secondLinks = useMemo(
    () => [
      "Individual / Retail",
      "Payments",
      "Knowledge Center",
      "Support",
    ],
    []
  );

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-rose-600 to-indigo-700 text-white flex items-center justify-center font-black">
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
              <a
                key={t}
                href="#"
                className="hover:text-slate-900 hover:underline underline-offset-8 decoration-2 decoration-indigo-600"
              >
                {t}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden sm:inline-flex items-center justify-center h-10 w-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50"
              title="Help"
            >
              ?
            </button>
            <button
              type="button"
              className="hidden sm:inline-flex items-center justify-center h-10 w-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50"
              title="Notifications"
            >
              🔔
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen((s) => !s)}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-rose-600 text-white font-semibold hover:bg-rose-700"
              >
                Login
                <span className="text-xs">▾</span>
              </button>

              {open ? (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                  <button
                    type="button"
                    className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50"
                    onClick={() => setOpen(false)}
                  >
                    Retail NetBanking
                  </button>
                  <button
                    type="button"
                    className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50"
                    onClick={() => setOpen(false)}
                  >
                    Corporate NetBanking
                  </button>
                  <button
                    type="button"
                    className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50"
                    onClick={() => setOpen(false)}
                  >
                    Register / Activate
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Secondary bar */}
      <div className="bg-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center gap-6 text-white/95 text-sm">
          {secondLinks.map((t) => (
            <a key={t} href="#" className="hover:text-white hover:underline underline-offset-8">
              {t}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
