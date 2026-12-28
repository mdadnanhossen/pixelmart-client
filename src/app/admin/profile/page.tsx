
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Camera,
  Save,
  Lock,
  CheckCircle2,
} from "lucide-react";

export default function AdminProfilePage() {
  const [name, setName] = useState("PixelMart Admin");
  const [email, setEmail] = useState("admin@pixelmart.com");
  const [phone, setPhone] = useState("+880 1700-000000");
  const [location, setLocation] = useState("Khulna, Bangladesh");
  const [bio, setBio] = useState(
    "Platform administrator responsible for managing the PixelMart marketplace."
  );
  const [message, setMessage] = useState("");

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("Profile updated locally. Backend integration is pending.");
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
            <UserRound size={24} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Profile</h1>
          <p className="mt-2 text-gray-500">
            Manage your administrator account information.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <aside className="space-y-6">
            <section className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
              <div className="relative mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-3xl font-bold text-white">
                PA
                <button
                  type="button"
                  aria-label="Change profile picture"
                  onClick={() =>
                    alert("Profile photo upload will be added with backend integration.")
                  }
                  className="absolute bottom-0 right-0 rounded-full border-2 border-white bg-white p-2 text-violet-600 shadow"
                >
                  <Camera size={15} />
                </button>
              </div>

              <h2 className="text-lg font-bold text-gray-900">{name}</h2>
              <p className="mt-1 text-sm text-gray-500">{email}</p>

              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                <ShieldCheck size={14} />
                Administrator
              </span>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 font-bold text-gray-900">Account Security</h3>

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                  <Lock size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Admin Role
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Administrative access must be verified by the backend.
                  </p>
                </div>
              </div>

              <Link
                href="/admin/settings"
                className="mt-5 block rounded-xl border border-gray-200 px-4 py-2.5 text-center text-sm font-semibold text-gray-600 hover:border-violet-300 hover:text-violet-600"
              >
                Security Settings
              </Link>
            </section>
          </aside>

          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-900">
                Personal Information
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Update your profile details.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Location
                  </label>
                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-violet-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  About
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none focus:border-violet-500"
                />
              </div>

              {message && (
                <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                  <CheckCircle2 size={17} />
                  {message}
                </div>
              )}

              <div className="flex justify-end border-t border-gray-100 pt-5">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
                >
                  <Save size={17} />
                  Save Changes
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
