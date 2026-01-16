// src/App.jsx
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import LoginPage from "./pages/LoginPage.jsx";
import OtpPage from "./pages/OtpPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ApplicationForm from "./pages/ApplicationForm.jsx";
import NomineePage from "./pages/NomineePage.jsx";
import UploadDocs from "./pages/UploadDocs.jsx";
import PreviewPage from "./pages/PreviewPage.jsx";
import LoanPage from "./pages/LoanPage.jsx";
import SupportPage from "./pages/SupportPage.jsx";
import AtmLocatorPage from "./pages/AtmLocatorPage.jsx";

function App() {
  const navigate = useNavigate();

  // who is logged in
  const [currentUser, setCurrentUser] = useState(null);
  const [otpVerified, setOtpVerified] = useState(false);

// ALL applications (in-progress + completed)
  const [applications, setApplications] = useState([]);

  // which URN we are editing right now
  const [activeUrn, setActiveUrn] = useState(null);

  // -----------------------------------
  // Persist auth + applications in localStorage (lightweight demo auth)
  // -----------------------------------
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("ntb_user");
      const savedOtp = localStorage.getItem("ntb_otpVerified");
      const savedApps = localStorage.getItem("ntb_applications");
      const savedActive = localStorage.getItem("ntb_activeUrn");

      if (savedUser) setCurrentUser(JSON.parse(savedUser));
      if (savedOtp === "true") setOtpVerified(true);
      if (savedApps) setApplications(JSON.parse(savedApps));
      if (savedActive) setActiveUrn(savedActive);
    } catch (e) {
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    try {
      if (currentUser) localStorage.setItem("ntb_user", JSON.stringify(currentUser));
      else localStorage.removeItem("ntb_user");

      localStorage.setItem("ntb_otpVerified", String(otpVerified));
    } catch (e) {}
  }, [currentUser, otpVerified]);

  useEffect(() => {
    try {
      localStorage.setItem("ntb_applications", JSON.stringify(applications));
      if (activeUrn) localStorage.setItem("ntb_activeUrn", activeUrn);
      else localStorage.removeItem("ntb_activeUrn");
    } catch (e) {}
  }, [applications, activeUrn]);

  const isAuthed = !!currentUser && otpVerified;

  const handleLogout = () => {
    setCurrentUser(null);
    setOtpVerified(false);
    setActiveUrn(null);

    try {
      localStorage.removeItem("ntb_user");
      localStorage.setItem("ntb_otpVerified", "false");
    } catch (e) {}

    navigate("/", { replace: true });
  };

// -----------------------------------
  // Helpers
  // -----------------------------------
  const generateUrn = () => {
    const random = Math.floor(100000 + Math.random() * 900000);
    return `URN${random}`;
  };

  const getActiveApp = () =>
    applications.find((app) => app.urn === activeUrn) || null;

  const activeApp = getActiveApp();

  // update only the active application
  const updateActiveApp = (updater) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.urn !== activeUrn) return app;
        const updated =
          typeof updater === "function" ? updater(app) : { ...app, ...updater };
        return updated;
      })
    );
  };

  // -----------------------------------
  // Start new application
  // -----------------------------------
  const handleStartNewApplication = () => {
    const today = new Date().toISOString().slice(0, 10);
    const urn = generateUrn();
    const name = `Savings Account Opening - ${urn}`;

    const newApp = {
      urn,
      name,
      status: "In Progress", // or "Completed"
      startDate: today,
      endDate: null,
      lastStepPath: "/application",
      applicationData: null,
      nomineeData: null,
      docPreviews: {
        aadhaar: null,
        pan: null,
        address: null,
      },
    };

    setApplications((prev) => [...prev, newApp]);
    setActiveUrn(urn);
    navigate("/application");
  };

  // -----------------------------------
  // Resume existing in-progress application
  // -----------------------------------
  const handleResumeApplication = (urn) => {
    const app = applications.find((a) => a.urn === urn);
    if (!app) return;

    setActiveUrn(urn);
    const target = app.lastStepPath || "/application";
    navigate(target);
  };

  // -----------------------------------
  // Confirm submit (from Preview)
  // -----------------------------------
  const handleConfirmSubmit = () => {
    const today = new Date().toISOString().slice(0, 10);

    updateActiveApp((app) => ({
      ...app,
      status: "Completed",
      endDate: today,
      lastStepPath: null,
    }));

    // we are done editing this app
    setActiveUrn(null);
  };

  // setting last step path from pages when clicking Home
  const handleSetLastStep = (path) => {
    updateActiveApp((app) => ({
      ...app,
      lastStepPath: path,
    }));
  };

  return (
    <div className="app-container">
      <Routes>
        {/* HOME (Dashboard first if authenticated) */}
        <Route
          path="/"
          element={
            isAuthed ? (
              <DashboardPage
                user={currentUser}
                applications={applications}
                onStartNewApplication={handleStartNewApplication}
                onResumeApplication={handleResumeApplication}
                onLogout={handleLogout}
              />
            ) : (
              <LoginPage
                onLogin={(u) => {
                  setCurrentUser(u);
                  setOtpVerified(false);
                }}
              />
            )
          }
        />


        {/* OTP */}
        <Route
          path="/otp"
          element={
            currentUser ? <OtpPage user={currentUser} onVerified={() => setOtpVerified(true)} onLogout={handleLogout} /> : <Navigate to="/" replace />
          }
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            isAuthed ? (
              <DashboardPage
                user={currentUser}
                onLogout={handleLogout}
                applications={applications}
                onStartNewApplication={handleStartNewApplication}
                onResumeApplication={handleResumeApplication}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* APPLICATION FORM */}
        <Route
          path="/application"
          element={
            isAuthed ? (
              activeApp ? (
                <ApplicationForm user={currentUser} onLogout={handleLogout} onSave={(formData) => {
                    updateActiveApp((app) => ({
                      ...app,
                      applicationData: formData,
                      status: "In Progress",
                      lastStepPath: "/nominee",
                    }));
                  }}
                  initialData={activeApp.applicationData}
                  onSetLastStep={handleSetLastStep}
                />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* NOMINEE */}
        <Route
          path="/nominee"
          element={
            isAuthed ? (
              activeApp ? (
                <NomineePage user={currentUser} onLogout={handleLogout} onSave={(nomineeForm) => {
                    updateActiveApp((app) => ({
                      ...app,
                      nomineeData: nomineeForm,
                      status: "In Progress",
                      lastStepPath: "/upload-docs",
                    }));
                  }}
                  onSetLastStep={handleSetLastStep}
                  initialData={activeApp.nomineeData}
                />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* UPLOAD DOCS */}
        <Route
          path="/upload-docs"
          element={
            isAuthed ? (
              activeApp ? (
                <UploadDocs user={currentUser} onLogout={handleLogout} onSavePreviews={(previews) => {
                    updateActiveApp((app) => ({
                      ...app,
                      docPreviews: previews,
                      status: "In Progress",
                      lastStepPath: "/preview",
                    }));
                  }}
                  initialPreviews={activeApp.docPreviews}
                  onSetLastStep={handleSetLastStep}
                />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* PREVIEW */}
        <Route
          path="/preview"
          element={
            isAuthed ? (
              activeApp ? (
                <PreviewPage user={currentUser} onLogout={handleLogout} applicationData={activeApp.applicationData}
                  nomineeData={activeApp.nomineeData}
                  docPreviews={activeApp.docPreviews}
                  onConfirmSubmit={handleConfirmSubmit}
                  onSetLastStep={handleSetLastStep}
                />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* FALLBACK */}
        
        <Route
          path="/loan"
          element={
            isAuthed ? (
              <LoanPage user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/support"
          element={
            isAuthed ? (
              <SupportPage user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/atm"
          element={
            isAuthed ? (
              <AtmLocatorPage user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
<Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
