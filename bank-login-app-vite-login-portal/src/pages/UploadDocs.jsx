import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PortalShell from "../components/PortalShell.jsx";
import PortalHeaderAuth from "../components/PortalHeaderAuth.jsx";

export default function UploadDocs({
  user,
  onLogout,
  onSavePreviews,
  initialPreviews,
  onSetLastStep,
}) {
  const navigate = useNavigate();

  const [files, setFiles] = useState({
    aadhaar: null,
    pan: null,
    address: null,
  });

  const [previews, setPreviews] = useState(
    () =>
      initialPreviews || {
        aadhaar: null,
        pan: null,
        address: null,
      }
  );

  const [errorText, setErrorText] = useState("");

  const handleLogout = () => {
    if (typeof onLogout === "function") onLogout();
    navigate("/", { replace: true });
  };

  const handleHome = () => {
    if (typeof onSetLastStep === "function") onSetLastStep("/upload-docs");
    navigate("/dashboard");
  };

  const handleFile = (key, file) => {
    if (!file) return;

    const okTypes = ["image/png", "image/jpeg", "image/jpg", "application/pdf"];
    if (!okTypes.includes(file.type)) {
      setErrorText("Only PNG, JPG, JPEG or PDF files are allowed.");
      return;
    }

    setErrorText("");

    const reader = new FileReader();
    reader.onload = () => {
      setFiles((prev) => ({ ...prev, [key]: file }));
      setPreviews((prev) => ({ ...prev, [key]: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!previews.aadhaar || !previews.pan || !previews.address) {
      setErrorText("Please upload all required documents: Aadhaar, PAN and Address proof.");
      return;
    }

    setErrorText("");

    if (typeof onSavePreviews === "function") onSavePreviews(previews);

    if (typeof onSetLastStep === "function") onSetLastStep("/upload-docs");
    navigate("/preview");
  };

  return (
    <PortalShell
      header={<PortalHeaderAuth user={user} onLogout={handleLogout} />}
      breadcrumb="Home / Digital Banking / KYC Application / Upload Documents"
      title="Upload Documents"
      subtitle="Upload clear and readable images/PDFs. You can preview before submitting your application."
      bullets={[
        "Allowed: PNG / JPG / PDF",
        "Secure preview before submit",
        "Required: Aadhaar, PAN, Address",
      ]}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Document Upload
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Upload all mandatory documents to proceed.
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

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { key: "aadhaar", label: "Aadhaar *" },
              { key: "pan", label: "PAN *" },
              { key: "address", label: "Address Proof *" },
            ].map((d) => (
              <div key={d.key} className="rounded-2xl border border-slate-200 p-4">
                <div className="text-sm font-extrabold text-slate-900">{d.label}</div>
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.pdf"
                  onChange={(e) => handleFile(d.key, e.target.files?.[0])}
                  className="mt-3 block w-full text-sm"
                />

                <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 min-h-[110px] flex items-center justify-center overflow-hidden">
                  {previews[d.key] ? (
                    previews[d.key].toString().startsWith("data:application/pdf") ? (
                      <div className="text-xs text-slate-600 text-center">
                        PDF uploaded ✓
                        <div className="mt-1 text-[11px] text-slate-500">
                          (Preview available on next screen)
                        </div>
                      </div>
                    ) : (
                      <img
                        src={previews[d.key]}
                        alt={`${d.key} preview`}
                        className="max-h-[130px] object-contain"
                      />
                    )
                  ) : (
                    <div className="text-xs text-slate-500 text-center">
                      No file selected
                    </div>
                  )}
                </div>
              </div>
            ))}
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
            Save Uploads & Continue
          </button>
        </form>
      </div>
    </PortalShell>
  );
}
