// src/components/PortalShell.jsx
import heroImg from "../assets/banking-hero.jpg";
import loginBg from "../assets/login-bg.png";

/**
 * Shared portal-style shell used across the app to keep a consistent
 * "real bank portal" UI like Login/OTP screens.
 */
export default function PortalShell({
  header,
  breadcrumb = "Home / Digital Banking / Online Services",
  title,
  subtitle,
  bullets = [],
  mode = "clean", // "clean" (bank login/otp style) | "hero" (image hero)
  children,
}) {
  const isHero = mode === "hero";

  return (
    <div className="min-h-screen w-full bg-[#f5f7fb]">
      {header}

      <section className={isHero ? "relative overflow-hidden" : "relative overflow-hidden"}>
        {isHero ? (
          <div className="absolute inset-0">
            <img src={heroImg} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/45 to-slate-900/20" />
          </div>
        ) : (
          <>
            {/* Background illustration (like a real internet banking login page)
               - not shown as a direct <img>
               - softly blended so the form stays readable
            */}
            <div
              className="absolute inset-0 bg-no-repeat bg-left bg-contain"
              style={{ backgroundImage: `url(${loginBg})`, opacity: 0.55 }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/90" />

            {/* subtle portal glow */}
            <div className="pointer-events-none absolute -top-16 -left-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
          </>
        )}

        <div className={isHero ? "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14" : "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14"}>
          <div className={isHero ? "text-xs text-white/80" : "text-xs text-slate-600"}>{breadcrumb}</div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Left: information */}
            <div className={isHero ? "text-white" : "text-slate-900"}>
              {title ? (
                <h1 className={isHero ? "text-4xl sm:text-5xl font-extrabold tracking-tight" : "text-4xl sm:text-5xl font-extrabold tracking-tight"}>
                  {title}
                </h1>
              ) : null}

              {subtitle ? (
                <p className={isHero ? "mt-4 text-white/85 text-base sm:text-lg max-w-xl" : "mt-4 text-slate-600 text-base sm:text-lg max-w-xl"}>
                  {subtitle}
                </p>
              ) : null}

              {bullets?.length ? (
                <div className="mt-6 flex flex-wrap gap-3">
                  {bullets.map((b, idx) => (
                    <div
                      key={idx}
                      className={
                        isHero
                          ? "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm"
                          : "inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm"
                      }
                    >
                      <span className={isHero ? "inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15" : "inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"}>
                        ✓
                      </span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* No direct illustration image here.
                 The illustration is used as a blended page background (see above)
                 so every page keeps the same "secure portal" feel.
              */}
            </div>

            {/* Right: form/content card */}
            <div className={isHero ? "bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden" : "bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden"}>
              {children}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
