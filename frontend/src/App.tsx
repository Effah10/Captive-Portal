import { Navigate, Route, Routes } from "react-router-dom";

/**
 * Phase 1 placeholder shell.
 * Routes will split into @portal and @admin modules in later phases.
 */
export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
            <div className="max-w-md rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
              <h1 className="text-2xl font-semibold text-tabtech-primary">
                TabTech Captive Portal
              </h1>
              <p className="mt-2 text-slate-600">
                Frontend scaffold — portal and admin UIs coming next phase.
              </p>
            </div>
          </main>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
