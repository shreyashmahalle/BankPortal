import { useNavigate } from "react-router-dom";
import PortalShell from "../components/PortalShell.jsx";
import PortalHeaderAuth from "../components/PortalHeaderAuth.jsx";

export default function PreviewPage({
  user,
  onLogout,
  applicationData,
  nomineeData,
  docPreviews,
  onConfirmSubmit,
  onSetLastStep,
}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (typeof onLogout === "function") onLogout();
    navigate("/", { replace: true });
  };

  const handleConfirm = () => {
    if (typeof onConfirmSubmit === "function") onConfirmSubmit();
    alert("Application submitted successfully!");
    navigate("/dashboard");
  };

  const handleHome = () => {
    if (typeof onSetLastStep === "function") onSetLastStep("/preview");
    navigate("/dashboard");
  };

  const missingCoreData = !applicationData || !nomineeData;

  const InfoRow = ({ k, v }) => (
    <div className="flex items-start justify-between gap-4 py-2 border-b border-slate-100">
      <div className="text-xs font-semibold text-slate-600">{k}</div>
      <div className="text-sm font-semibold text-slate-900 text-right">{v || "-"}</div>
    </div>
  );

  return (
    <PortalShell
      header={<PortalHeaderAuth user={user} onLogout={handleLogout} />}
      breadcrumb="Home / Digital Banking / KYC Application / Preview"
      title="Final Preview"
      subtitle="Review your details and uploaded documents before submitting."
      bullets={[
        "Verify applicant + nominee",
        "Confirm uploads are clear",
        "Submit to complete journey",
      ]}
    >
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Confirm Your Details
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Please check everything carefully before submit.
            </p>
          </div>

          <button
            type="button"
            onClick={handleHome}
            className="text-xs px-3 py-1.5 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
          >
            Dashboard
          </button>
        </div>

        {missingCoreData ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            Some details are missing. Please complete the earlier steps.
          </div>
        ) : null}

        {/* Applicant */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-3">
            <div className="text-sm font-extrabold text-slate-900">Applicant</div>
          </div>
          <div className="p-4">
            <InfoRow k="Name" v={`${applicationData?.fname || ""} ${applicationData?.mname || ""} ${applicationData?.lname || ""}`.trim()} />
            <InfoRow k="Address" v={`${applicationData?.line1 || ""} ${applicationData?.line2 || ""} ${applicationData?.line3 || ""}`.trim()} />
            <InfoRow k="State / District" v={`${applicationData?.state || "-"} / ${applicationData?.district || "-"}`} />
            <InfoRow k="Pincode" v={applicationData?.pincode} />
            <InfoRow k="Aadhaar" v={applicationData?.aadhaar} />
            <InfoRow k="PAN" v={applicationData?.pan} />
          </div>
        </div>

        {/* Nominee */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-3">
            <div className="text-sm font-extrabold text-slate-900">Nominee</div>
          </div>
          <div className="p-4">
            <InfoRow k="Name" v={`${nomineeData?.fname || ""} ${nomineeData?.mname || ""} ${nomineeData?.lname || ""}`.trim()} />
            <InfoRow k="Relationship" v={nomineeData?.relation} />
            <InfoRow k="DOB / Age" v={`${nomineeData?.dob || "-"} / ${nomineeData?.age || "-"}`} />
            <InfoRow k="State / District" v={`${nomineeData?.state || "-"} / ${nomineeData?.district || "-"}`} />
            <InfoRow k="Pincode" v={nomineeData?.pincode} />
          </div>
        </div>

        {/* Documents */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-3">
            <div className="text-sm font-extrabold text-slate-900">Documents</div>
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              ["Aadhaar", docPreviews?.aadhaar],
              ["PAN", docPreviews?.pan],
              ["Address Proof", docPreviews?.address],
            ].map(([label, src]) => (
              <div key={label} className="rounded-2xl border border-slate-200 p-3 bg-white">
                <div className="text-xs font-semibold text-slate-700">{label}</div>
                <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 min-h-[120px] flex items-center justify-center overflow-hidden">
                  {src ? (
                    src.toString().startsWith("data:application/pdf") ? (
                      <div className="text-xs text-slate-600 text-center">PDF uploaded ✓</div>
                    ) : (
                      <img src={src} alt={`${label} preview`} className="max-h-[160px] object-contain" />
                    )
                  ) : (
                    <div className="text-xs text-slate-500">Not uploaded</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => navigate("/upload-docs")}
            className="w-full sm:w-auto rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            Back to Upload
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full sm:flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition"
          >
            Confirm & Submit
          </button>
        </div>
      </div>
    </PortalShell>
  );
}
