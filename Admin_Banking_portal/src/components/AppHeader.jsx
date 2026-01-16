import { Link, useLocation } from "react-router-dom";

export default function AppHeader({
  user,
  onLogout,
  onStartNewApplication,
  compact = false,
}) {
  const { pathname } = useLocation();

  const shell =
    (compact
      ? "bg-white/70 border border-slate-200 text-slate-800"
      : "bg-slate-950/70 border border-white/10 text-slate-50") +
    " backdrop-blur-xl shadow-sm rounded-3xl";

  const navBase =
    "px-3 py-2 rounded-xl text-xs font-semibold transition";

  const navActive = compact
    ? "bg-indigo-600 text-white"
    : "bg-white/10 text-slate-50";

  const navIdle = compact
    ? "text-slate-700 hover:bg-slate-100"
    : "text-slate-300 hover:bg-white/5 hover:text-slate-50";

  const NavItem = ({ to, label }) => (
    <Link
      to={to}
      className={navBase + " " + (pathname === to ? navActive : navIdle)}
    >
      {label}
    </Link>
  );

  return (
    <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
      <div className={shell + " px-5 py-4"}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={
                "h-11 w-11 rounded-2xl flex items-center justify-center " +
                (compact
                  ? "bg-gradient-to-br from-indigo-600 via-sky-600 to-emerald-600 text-white"
                  : "bg-gradient-to-br from-orange-500 to-amber-400 text-slate-950")
              }
            >
              <span className="font-extrabold">B</span>
            </div>

            <div className="leading-tight">
              <div className={"text-sm font-extrabold " + (compact ? "text-slate-900" : "text-slate-50")}>
                NovaTrust Bank
              </div>
              <div className={"text-[11px] " + (compact ? "text-slate-600" : "text-slate-300")}>
                Anytime • Anywhere • Secure
              </div>
            </div>
          </div>

          {!compact ? (
            <div className="hidden md:flex items-center gap-2">
              <NavItem to="/dashboard" label="Dashboard" />
              <NavItem to="/application" label="Application" />
              <NavItem to="/nominee" label="Nominee" />
              <NavItem to="/upload-docs" label="Upload Docs" />
              <NavItem to="/preview" label="Preview" />
            </div>
          ) : null}

          <div className="flex items-center gap-3">
            {user?.fullName ? (
              <div className="hidden sm:block text-right">
                <div className={"text-xs font-semibold " + (compact ? "text-slate-800" : "text-slate-100")}>
                  {user.fullName}
                </div>
                <div className={"text-[11px] " + (compact ? "text-slate-500" : "text-slate-400")}>
                  {user.username?.toUpperCase()}
                </div>
              </div>
            ) : null}

            {onStartNewApplication && !compact ? (
              <button
                onClick={onStartNewApplication}
                className="rounded-2xl bg-orange-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-orange-400 active:scale-[0.99] transition"
              >
                Start New Application
              </button>
            ) : null}

            {onLogout && !compact ? (
              <button
                onClick={onLogout}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-100 hover:bg-white/10 active:scale-[0.99] transition"
              >
                Logout
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
