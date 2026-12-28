
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Settings,
  Globe,
  Bell,
  ShieldCheck,
  Save,
  Store,
  Mail,
  Lock,
  CheckCircle2,
} from "lucide-react";

export default function AdminSettingsPage() {
  const [platformName, setPlatformName] = useState("PixelMart");
  const [supportEmail, setSupportEmail] = useState("support@pixelmart.com");
  const [commission, setCommission] = useState("10");
  const [maintenance, setMaintenance] = useState(false);
  const [registration, setRegistration] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [newProductAlerts, setNewProductAlerts] = useState(true);
  const [message, setMessage] = useState("");

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("Settings saved locally. Backend integration is pending.");
  };

  const Toggle = ({
    label,
    description,
    checked,
    onChange,
  }: {
    label: string;
    description: string;
    checked: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-5 last:border-0">
      <div>
        <p className="font-semibold text-gray-900">{label}</p>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-violet-600" : "bg-gray-300"
        }`}
        aria-label={`Toggle ${label}`}
        aria-pressed={checked}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Admin Dashboard
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
            <Settings size={24} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Platform Settings
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your marketplace configuration and preferences.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <Globe className="text-violet-600" size={21} />
              <div>
                <h2 className="font-bold text-gray-900">General Settings</h2>
                <p className="text-sm text-gray-500">Basic platform information</p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Platform Name
                </label>
                <input
                  value={platformName}
                  onChange={(e) => setPlatformName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Support Email
                </label>
                <input
                  type="email"
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Seller Commission (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={commission}
                  onChange={(e) => setCommission(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  required
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-2 flex items-center gap-3">
              <Store className="text-violet-600" size={21} />
              <div>
                <h2 className="font-bold text-gray-900">Marketplace Controls</h2>
                <p className="text-sm text-gray-500">Control platform availability</p>
              </div>
            </div>

            <Toggle
              label="Maintenance Mode"
              description="Temporarily disable public marketplace access."
              checked={maintenance}
              onChange={setMaintenance}
            />
            <Toggle
              label="New User Registration"
              description="Allow new buyers and sellers to register."
              checked={registration}
              onChange={setRegistration}
            />
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-2 flex items-center gap-3">
              <Bell className="text-violet-600" size={21} />
              <div>
                <h2 className="font-bold text-gray-900">Notifications</h2>
                <p className="text-sm text-gray-500">Manage admin notifications</p>
              </div>
            </div>

            <Toggle
              label="Email Notifications"
              description="Receive important platform updates by email."
              checked={emailNotifications}
              onChange={setEmailNotifications}
            />
            <Toggle
              label="New Product Alerts"
              description="Get notified when sellers submit new products."
              checked={newProductAlerts}
              onChange={setNewProductAlerts}
            />
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <ShieldCheck className="text-violet-600" size={21} />
              <div>
                <h2 className="font-bold text-gray-900">Security</h2>
                <p className="text-sm text-gray-500">Platform security information</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-gray-50 p-4">
              <Lock className="mt-0.5 text-gray-500" size={19} />
              <div>
                <p className="font-semibold text-gray-800">Admin Authentication</p>
                <p className="mt-1 text-sm text-gray-500">
                  Admin access should be protected by backend role-based
                  authorization. UI settings do not replace server-side security.
                </p>
              </div>
            </div>
          </section>

          {message && (
            <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
            >
              <Save size={18} />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

