// src/pages/NomineePage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PortalShell from "../components/PortalShell.jsx";
import PortalHeaderAuth from "../components/PortalHeaderAuth.jsx";

export default function NomineePage({ user, onLogout, onSave, onSetLastStep, initialData }) {
  const navigate = useNavigate();

  const [form, setForm] = useState(
    () =>
      initialData || {
        fname: "",
        mname: "",
        lname: "",
        relation: "",
        dob: "",
        age: "",
        line1: "",
        line2: "",
        line3: "",
        state: "Maharashtra",
        district: "Pune",
        pincode: "411045",
      }
  );

  const [errorText, setErrorText] = useState("");

  const handleLogout = () => {
    if (typeof onLogout === "function") onLogout();
    navigate("/", { replace: true });
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.fname || !form.lname || !form.relation) {
      setErrorText("Please fill all required fields marked with *.");
      return;
    }

    setErrorText("");

    if (typeof onSave === "function") onSave(form);

    if (typeof onSetLastStep === "function") onSetLastStep("/nominee");
    navigate("/upload-docs");
  };

  const handleHome = () => {
    if (typeof onSetLastStep === "function") onSetLastStep("/nominee");
    navigate("/dashboard");
  };

  return (
    <PortalShell
      header={<PortalHeaderAuth user={user} onLogout={handleLogout} />}
      breadcrumb="Home / Digital Banking / KYC Application / Nominee"
      title="Nominee Details"
      subtitle="Add nominee information for the onboarding journey."
      bullets={[
        "Required fields validation",
        "Continue to secure upload",
        "Preview before submit",
      ]}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Add Nominee Details
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Fields marked with <span className="font-semibold">*</span> are mandatory.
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

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* NAME */}
          <div>
            <h3 className="text-sm font-extrabold text-slate-800 mb-3">
              Nominee Name
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  First Name *
                </label>
                <input
                  type="text"
                  name="fname"
                  value={form.fname}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Middle Name
                </label>
                <input
                  type="text"
                  name="mname"
                  value={form.mname}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lname"
                  value={form.lname}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>
            </div>
          </div>

          {/* RELATIONSHIP */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Relationship *
            </label>
            <input
              type="text"
              name="relation"
              value={form.relation}
              onChange={handleChange}
              placeholder="Father / Mother / Brother / Sister"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          {/* DOB + AGE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Date of Birth
              </label>
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Age
              </label>
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>
          </div>

          {/* ADDRESS */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-slate-800">Address</h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Address Line 1
              </label>
              <input
                type="text"
                name="line1"
                value={form.line1}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Address Line 2
              </label>
              <input
                type="text"
                name="line2"
                value={form.line2}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Address Line 3
              </label>
              <input
                type="text"
                name="line3"
                value={form.line3}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  State
                </label>
                <select
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
                >
                  <option>Maharashtra</option>
                  <option>Karnataka</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  District
                </label>
                <select
                  name="district"
                  value={form.district}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/30"
                >
                  <option>Pune</option>
                  <option>Mumbai</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pincode
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  readOnly
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500"
                />
              </div>
            </div>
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
            Save Nominee & Proceed
          </button>
        </form>
      </div>
    </PortalShell>
  );
}
