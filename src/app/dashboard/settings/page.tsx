
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import {
  ArrowLeft,
  Bell,
  LockKeyhole,
  ShieldCheck,
  Eye,
  EyeOff,
  Save,
  Mail,
  Smartphone,
  Settings,
} from "lucide-react";

export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotions, setPromotions] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handlePasswordUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setMessage("New password and confirm password do not match.");
      return;
    }

    setMessage("Password update will be available after auth integration.");
  };

  const handlePreferencesSave = () => {
    setMessage("Preferences are currently saved only in this page session.");
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/dashboard"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-violet-600">
              ACCOUNT MANAGEMENT
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Account Settings
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage your security and notification preferences.
            </p>
          </div>

          <div className="space-y-6">
            {/* Password */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <LockKeyhole size={21} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">
                    Change Password
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Update your account password.
                  </p>
                </div>
              </div>

              <form onSubmit={handlePasswordUpdate} className="max-w-xl space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Current Password
                  </label>
                  <input
                    required
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      required
                      minLength={8}
                      type={showPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Confirm New Password
                  </label>
                  <input
                    required
                    minLength={8}
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  <LockKeyhole size={16} />
                  Update Password
                </button>
              </form>
            </section>

            {/* Notifications */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Bell size={21} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">
                    Notification Preferences
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Choose what updates you want to receive.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {[
                  {
                    title: "Email Notifications",
                    description: "Receive important updates via email.",
                    value: emailNotifications,
                    setter: setEmailNotifications,
                    Icon: Mail,
                  },
                  {
                    title: "Order Updates",
                    description: "Get notified about purchases and payments.",
                    value: orderUpdates,
                    setter: setOrderUpdates,
                    Icon: Smartphone,
                  },
                  {
                    title: "Promotional Emails",
                    description: "Receive product news and special offers.",
                    value: promotions,
                    setter: setPromotions,
                    Icon: Bell,
                  },
                ].map((item) => {
                  const Icon = item.Icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={19} className="shrink-0 text-slate-400" />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={item.value}
                        onClick={() => item.setter(!item.value)}
                        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                          item.value ? "bg-violet-600" : "bg-slate-300"
                        }`}
                      >
                        <span
                          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                            item.value ? "left-6" : "left-1"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handlePreferencesSave}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                <Save size={16} />
                Save Preferences
              </button>
            </section>

            {/* Security */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">
                    Security Settings
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Additional protection for your account.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Two-Factor Authentication
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Enable an additional verification step.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={twoFactor}
                  onClick={() => setTwoFactor(!twoFactor)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    twoFactor ? "bg-violet-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      twoFactor ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-400">
                Security options will be connected to the authentication
                backend before they become active.
              </p>
            </section>

            {message && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                {message}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
