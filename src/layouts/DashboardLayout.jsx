
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import useAuthStore from "../store/authStore";

export default function DashboardLayout({ title }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const licenseWarning = useAuthStore(
    (state) => state.licenseWarning
  );

  const dismissLicenseWarning = useAuthStore(
    (state) => state.dismissLicenseWarning
  );

  return (
    <div className="flex w-screen h-screen bg-[var(--secondary)] overflow-hidden relative text-[var(--quinary)] font-sans antialiased">

      {/* License Expiry Warning Modal */}
      {licenseWarning && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">

          <div className="w-full max-w-md rounded-2xl bg-[var(--surface)] shadow-2xl border border-[var(--neutral-200)] p-6">

            {/* Header */}
            <div className="flex items-center gap-3 mb-5">

              <div className="w-12 h-12 rounded-full bg-[var(--warning)]/10 flex items-center justify-center text-2xl">
                ⚠️
              </div>

              <div>
                <h2 className="text-lg font-bold text-[var(--quinary)]">
                  License Expiry Reminder
                </h2>

                <p className="text-xs text-[var(--neutral-500)]">
                  Action required
                </p>
              </div>

            </div>

            {/* Message */}
            <p className="text-sm text-[var(--neutral-600)] leading-relaxed mb-5">
              Your software license is going to expire in{" "}

              <span className="font-bold text-[var(--warning)]">
                {licenseWarning.days_remaining}{" "}
                {licenseWarning.days_remaining === 1 ? "day" : "days"}
              </span>.

              Please contact support to renew your license and avoid interruption.
            </p>

            {/* Expiry Date */}
            <div className="rounded-xl bg-[var(--neutral-50)] border border-[var(--neutral-200)] p-4 mb-6">

              <p className="text-xs text-[var(--neutral-500)] mb-1">
                License Expiry Date
              </p>

              <p className="font-bold text-[var(--quinary)]">
                {licenseWarning.expires_at}
              </p>

            </div>

            {/* Dismiss */}
            <button
              onClick={dismissLicenseWarning}
              className="w-full rounded-xl bg-[var(--primary)] text-white font-semibold py-3 hover:opacity-90 transition cursor-pointer"
            >
              Understood
            </button>

          </div>

        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden md:block md:w-64 lg:w-72 h-full shrink-0 border-r border-gray-200 bg-white">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Drawer Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden transition-opacity duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer Canvas */}
      <div
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white transition-transform duration-300 transform md:hidden ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar closeMobileMenu={() => setIsMobileOpen(false)} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 h-full flex flex-col min-w-0">

        <Navbar
          title={title}
          onMenuToggle={() => setIsMobileOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50/50">
          <Outlet />
        </main>

      </div>

    </div>
  );
}
