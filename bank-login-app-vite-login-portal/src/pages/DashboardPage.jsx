import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PortalShell from "../components/PortalShell.jsx";
import PortalHeaderAuth from "../components/PortalHeaderAuth.jsx";

function StatCard({ label, value, sub }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 hover:translate-y-[-1px] transition">
      <div className="text-[11px] text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">{value}</div>
      {sub ? <div className="mt-1 text-[11px] text-slate-500">{sub}</div> : null}
    </div>
  );
}

function StatusChip({ status }) {
  const base = "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold";
  if (status === "Completed") return <span className={`${base} border-emerald-200 bg-emerald-50 text-emerald-700`}>● Completed</span>;
  if (status === "In Progress") return <span className={`${base} border-amber-200 bg-amber-50 text-amber-800`}>● In Progress</span>;
  return <span className={`${base} border-slate-200 bg-slate-50 text-slate-700`}>● {status}</span>;
}

export default function DashboardPage({
  user,
  applications = [],
  onLogout,
  onStartNewApplication,
  onResumeApplication,
}) {
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const total = applications.length;
    const inProgress = applications.filter((a) => a.status === "In Progress").length;
    const completed = applications.filter((a) => a.status === "Completed").length;
    const lastUrn = applications.length ? applications[applications.length - 1]?.urn : "-";
    return { total, inProgress, completed, lastUrn };
  }, [applications]);

  const roleTitle = (user?.username || "").toUpperCase();
  const welcomeTitle =
    user?.username === "maker"
      ? "Maker Dashboard"
      : user?.username === "checker"
      ? "Checker Dashboard"
      : user?.username === "auditor"
      ? "Auditor Dashboard"
      : "Admin Console";

  const handleLogout = () => {
    if (typeof onLogout === "function") onLogout();
    navigate("/", { replace: true });
  };

  const handleStart = () => {
    if (typeof onStartNewApplication === "function") onStartNewApplication();
  };

  const handleRowClick = (row) => {
    if (row.status !== "In Progress") return;
    if (typeof onResumeApplication === "function") onResumeApplication(row.urn);
  };

  return (
    <PortalShell
      header={<PortalHeaderAuth user={user} onLogout={handleLogout} />}
      breadcrumb="Home / Digital Banking / Dashboard"
      title={welcomeTitle}
      subtitle="Use this portal to start and track application journeys. Access KYC application, loan request, support and ATM locator from quick actions."
      bullets={[
        `Session Active • Role: ${roleTitle || "USER"}`,
        "Start / resume KYC application",
        "Loan request + support tickets",
        "Secure document upload + preview",
      ]}
    >
      <div className="p-6 sm:p-8 space-y-6">
        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Applications" value={stats.total} sub="All journeys" />
          <StatCard label="In Progress" value={stats.inProgress} sub="Pending steps" />
          <StatCard label="Completed" value={stats.completed} sub="Submitted" />
          <StatCard label="Last URN" value={stats.lastUrn} sub="Most recent" />
        </div>

        {/* QUICK ACTIONS */}
        <div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-extrabold text-slate-900">Quick actions</div>
              <div className="text-xs text-slate-500">Choose a module to continue</div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 md:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={handleStart}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:shadow-md transition"
            >
              <div className="text-[11px] text-slate-500">Start</div>
              <div className="mt-1 text-base font-extrabold text-slate-900">KYC Application</div>
              <div className="mt-1 text-[11px] text-slate-500">Begin onboarding journey</div>
            </button>

            <button
              type="button"
              onClick={() => navigate("/loan")}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:shadow-md transition"
            >
              <div className="text-[11px] text-slate-500">Apply</div>
              <div className="mt-1 text-base font-extrabold text-slate-900">Loan Request</div>
              <div className="mt-1 text-[11px] text-slate-500">Submit a demo loan request</div>
            </button>

            <button
              type="button"
              onClick={() => navigate("/support")}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:shadow-md transition"
            >
              <div className="text-[11px] text-slate-500">Help</div>
              <div className="mt-1 text-base font-extrabold text-slate-900">Support</div>
              <div className="mt-1 text-[11px] text-slate-500">Raise a ticket / FAQs</div>
            </button>

            <button
              type="button"
              onClick={() => navigate("/atm")}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:shadow-md transition"
            >
              <div className="text-[11px] text-slate-500">Find</div>
              <div className="mt-1 text-base font-extrabold text-slate-900">ATM Near You</div>
              <div className="mt-1 text-[11px] text-slate-500">Use location to find ATMs</div>
            </button>
          </div>
        </div>

        {/* APPLICATIONS */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-3">
            <div className="text-sm font-extrabold text-slate-900">Applications</div>
            <div className="text-xs text-slate-500">Click an in-progress journey to resume</div>
          </div>

          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="text-[11px] text-slate-500 bg-white">
                <tr className="border-b border-slate-200">
                  <th className="text-left font-semibold px-4 py-3">URN</th>
                  <th className="text-left font-semibold px-4 py-3">Applicant</th>
                  <th className="text-left font-semibold px-4 py-3">Status</th>
                  <th className="text-left font-semibold px-4 py-3">Updated</th>
                </tr>
              </thead>
              <tbody>
                {applications.length ? (
                  applications
                    .slice()
                    .reverse()
                    .map((row) => (
                      <tr
                        key={row.urn}
                        className={`border-b border-slate-100 ${row.status === "In Progress" ? "hover:bg-slate-50 cursor-pointer" : ""}`}
                        onClick={() => handleRowClick(row)}
                      >
                        <td className="px-4 py-3 font-semibold text-slate-900">{row.urn}</td>
                        <td className="px-4 py-3 text-slate-700">
                          {(row.applicationData?.fname || "-") + " " + (row.applicationData?.lname || "")}
                        </td>
                        <td className="px-4 py-3"><StatusChip status={row.status} /></td>
                        <td className="px-4 py-3 text-slate-600">{row.updatedOn || "-"}</td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td className="px-4 py-8 text-slate-500" colSpan={4}>
                      No applications yet. Click <span className="font-semibold text-slate-700">KYC Application</span> to start.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
