
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import {
  ArrowLeft,
  Download,
  FileArchive,
  FileCode2,
  FileImage,
  FileText,
  Search,
  ShieldCheck,
} from "lucide-react";

const downloads = [
  {
    id: 1,
    name: "Modern Dashboard UI Kit",
    category: "UI Kits",
    format: "Figma File",
    size: "24.5 MB",
    date: "Dec 15, 2026",
    Icon: FileImage,
  },
  {
    id: 2,
    name: "Creative Agency Website",
    category: "Templates",
    format: "HTML / CSS / JS",
    size: "12.8 MB",
    date: "Dec 12, 2026",
    Icon: FileCode2,
  },
  {
    id: 3,
    name: "Premium Icon Collection",
    category: "Graphics",
    format: "SVG / PNG",
    size: "8.2 MB",
    date: "Dec 08, 2026",
    Icon: FileArchive,
  },
  {
    id: 4,
    name: "Developer Portfolio Kit",
    category: "Templates",
    format: "ZIP Archive",
    size: "15.6 MB",
    date: "Dec 05, 2026",
    Icon: FileText,
  },
];

export default function DownloadsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/dashboard"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-violet-600">
                YOUR LIBRARY
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                My Downloads
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Access your purchased digital products anytime.
              </p>
            </div>

            <Link
              href="/products"
              className="rounded-xl bg-violet-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Explore More Products
            </Link>
          </div>

          {/* Download Summary */}
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <Download size={20} />
              </div>
              <p className="text-sm text-slate-500">Purchased Products</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">08</h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <ShieldCheck size={20} />
              </div>
              <p className="text-sm text-slate-500">Available Downloads</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">08</h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <FileArchive size={20} />
              </div>
              <p className="text-sm text-slate-500">Total File Size</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                61.1 MB
              </h2>
            </div>
          </div>

          {/* Download List */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-bold text-slate-900">
                  Purchased Products
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your digital product collection
                </p>
              </div>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search downloads..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-violet-500 sm:w-64"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {downloads.map((item) => {
                const Icon = item.Icon;

                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.category} · {item.format}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {item.size} · Purchased {item.date}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled
                      title="Download will be enabled after backend integration"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-400"
                    >
                      <Download size={17} />
                      Download
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <p className="mt-5 text-center text-xs text-slate-400">
            Your purchased files will be securely available after order and
            payment integration.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
