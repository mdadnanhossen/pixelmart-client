"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  Store,
  Camera,
  Globe,
  Mail,
  MapPin,
  Save,
  ThumbsUp,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import apiRequest from "@/lib/api";

interface SellerProfile {
  _id: string;
  name: string;
  email: string;
  storeName: string;
  storeDescription: string;
  website?: string;
  address?: string;
  status: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

interface SellerMeResponse {
  success: boolean;
  message: string;
  data: {
    seller: SellerProfile;
    stats: unknown;
  };
}

const emptyProfile = {
  storeName: "",
  description: "",
  email: "",
  website: "",
  location: "",
  instagram: "",
  facebook: "",
  linkedin: "",
};

export default function SellerStorePage() {
  const [storeName, setStoreName] = useState(emptyProfile.storeName);
  const [description, setDescription] = useState(
    emptyProfile.description
  );
  const [email, setEmail] = useState(emptyProfile.email);
  const [website, setWebsite] = useState(emptyProfile.website);
  const [location, setLocation] = useState(emptyProfile.location);
  const [instagram, setInstagram] = useState(emptyProfile.instagram);
  const [facebook, setFacebook] = useState(emptyProfile.facebook);
  const [linkedin, setLinkedin] = useState(emptyProfile.linkedin);

  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await apiRequest<SellerMeResponse>(
        "/api/v1/sellers/me"
      );

      const seller = response.data.seller;

      setStoreName(seller.storeName ?? "");
      setDescription(seller.storeDescription ?? "");
      setEmail(seller.email ?? "");
      setWebsite(seller.website ?? "");
      setLocation(seller.address ?? "");
      setInstagram(seller.socialLinks?.instagram ?? "");
      setFacebook(seller.socialLinks?.facebook ?? "");
      setLinkedin(seller.socialLinks?.linkedin ?? "");
      setStatus(seller.status);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your store profile."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProfile();
  }, [fetchProfile]);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSaving(true);

    try {
      await apiRequest<SellerMeResponse>("/api/v1/sellers/me", {
        method: "PATCH",
        body: JSON.stringify({
          storeName: storeName.trim(),
          storeDescription: description.trim(),
          website: website.trim(),
          address: location.trim(),
          socialLinks: {
            instagram: instagram.trim(),
            facebook: facebook.trim(),
            linkedin: linkedin.trim(),
          },
        }),
      });

      setMessage("Store profile updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update your store profile."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/seller"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-violet-600"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold text-violet-600">
              SELLER CENTER
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Store Profile
            </h1>
            <p className="mt-2 text-slate-500">
              Customize your store identity and public information.
            </p>
          </div>

          {/* Messages */}
          {error && (
            <div className="mb-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {loading && (
            <div className="mb-6 h-24 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          )}

          {/* Store Preview */}
          <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative flex h-48 items-center justify-center bg-gradient-to-r from-violet-700 via-indigo-600 to-blue-600">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute -left-10 -top-20 h-64 w-64 rounded-full border-[30px] border-white" />
                <div className="absolute -bottom-28 right-10 h-64 w-64 rounded-full border-[30px] border-white" />
              </div>

              <div className="relative text-center text-white">
                <Store size={35} className="mx-auto mb-2" />
                <p className="text-sm font-medium text-violet-100">
                  STORE BANNER PREVIEW
                </p>
              </div>
            </div>

            <div className="relative px-6 pb-6">
              <div className="-mt-12 mb-4 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-violet-500 to-indigo-700 text-white shadow-lg">
                <Store size={38} />
              </div>

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {loading ? "Loading..." : storeName || "Your Store"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Digital Creator • PixelMart Seller
                  </p>
                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 size={14} />
                  {status === "approved" ? "Active Store" : "Store"}
                </span>
              </div>
            </div>
          </section>

          <form onSubmit={handleSave} className="space-y-7">
            {/* Store Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-900">
                  Store Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Basic information displayed on your public store.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Store Name *
                  </label>
                  <input
                    required
                    minLength={3}
                    maxLength={50}
                    disabled={loading || saving}
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Store Description *
                  </label>
                  <textarea
                    required
                    minLength={10}
                    maxLength={500}
                    rows={5}
                    disabled={loading || saving}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:opacity-60"
                  />
                  <p className="mt-2 text-xs text-slate-400">
                    Introduce your brand and what customers can expect.
                  </p>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-900">
                  Contact Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Let customers know how to reach your business.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Mail size={15} />
                    Business Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    disabled
                    readOnly
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 outline-none"
                  />
                  <p className="mt-2 text-xs text-slate-400">
                    Your verified account email.
                  </p>
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Globe size={15} />
                    Website
                  </label>
                  <input
                    type="url"
                    value={website}
                    disabled={loading || saving}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://yourstore.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-60"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <MapPin size={15} />
                    Business Location
                  </label>
                  <input
                    maxLength={200}
                    value={location}
                    disabled={loading || saving}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-60"
                  />
                </div>
              </div>
            </section>

            {/* Social Links */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-900">
                  Social Media Links
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Connect your social profiles with your store.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Camera size={16} />
                    Instagram
                  </label>
                  <input
                    type="url"
                    value={instagram}
                    disabled={loading || saving}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="https://instagram.com/yourstore"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <ThumbsUp size={16} />
                    Facebook
                  </label>
                  <input
                    type="url"
                    value={facebook}
                    disabled={loading || saving}
                    onChange={(e) => setFacebook(e.target.value)}
                    placeholder="https://facebook.com/yourstore"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Briefcase size={16} />
                    LinkedIn
                  </label>
                  <input
                    type="url"
                    value={linkedin}
                    disabled={loading || saving}
                    onChange={(e) => setLinkedin(e.target.value)}
                    placeholder="https://linkedin.com/company/yourstore"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-60"
                  />
                </div>
              </div>
            </section>

            {/* Save */}
            <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                {message && (
                  <p className="text-sm font-medium text-emerald-600">
                    {message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-3 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Save Store Profile
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}
