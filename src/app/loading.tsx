
import { PackageSearch, LoaderCircle } from "lucide-react";
import BrandLogo from "@/components/brand/brand-logo";

export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-50 via-white to-indigo-50 px-4">
      <div className="text-center">
        <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-3xl border-4 border-violet-100 border-t-violet-600" />

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-200">
            <PackageSearch size={34} />
          </div>
        </div>

        <h1 className="flex justify-center">
          <BrandLogo theme="light" size="md" />
        </h1>

        <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-gray-500">
          <LoaderCircle size={16} className="animate-spin text-violet-600" />
          Preparing your experience...
        </div>

        <p className="mt-3 text-xs text-gray-400">
          Discover something amazing.
        </p>
      </div>
    </main>
  );
}
