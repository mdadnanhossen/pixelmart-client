
import Link from "next/link";
import {
  ArrowRight,
  Search,
  Sparkles,
  ShieldCheck,
  Zap,
  Download,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PopularCategories from "@/components/home/popular-categories";
import FeaturedProducts from "@/components/home/featured-products";
import WhyChooseUs from "@/components/home/why-choose-us";
import SellerCTA from "@/components/home/seller-cta";
import Footer from "@/components/layout/footer";

const HomePage = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <Navbar />

      <section className="relative">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-violet-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 top-60 h-[400px] w-[400px] rounded-full bg-indigo-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">

          {/* Hero Content */}
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700">
              <Sparkles size={16} />
              Your Creative Digital Marketplace
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight text-gray-950 md:text-7xl">
              Everything Digital.
              <span className="block bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                All in One Place.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-gray-500">
              Discover premium digital products, explore creative resources,
              and find everything you need to bring your ideas to life.
            </p>

            {/* Search */}
            <div className="mt-9 flex max-w-xl items-center gap-2 rounded-2xl border border-gray-200 bg-white p-2 shadow-lg shadow-gray-200/50">
              <Search className="ml-3 shrink-0 text-gray-400" size={21} />

              <Input
                placeholder="Search templates, UI kits, graphics..."
                className="border-0 shadow-none focus-visible:ring-0"
              />

              <Button className="rounded-xl bg-violet-600 px-6 hover:bg-violet-700">
                Search
              </Button>
            </div>

            {/* CTA */}
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href="/products">
                <Button size="lg" className="rounded-xl bg-violet-600 px-7 hover:bg-violet-700">
                  Explore Products
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>

              <Link href="/register">
                <Button size="lg" variant="outline" className="rounded-xl px-7">
                  Start Selling
                </Button>
              </Link>
            </div>

            {/* Trust features */}
            <div className="mt-12 flex flex-wrap gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-violet-600" />
                Secure Payments
              </div>

              <div className="flex items-center gap-2">
                <Zap size={18} className="text-violet-600" />
                Instant Access
              </div>

              <div className="flex items-center gap-2">
                <Download size={18} className="text-violet-600" />
                Digital Downloads
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-violet-200 via-indigo-100 to-purple-100 blur-2xl opacity-70" />

            <div className="relative rounded-[32px] border border-gray-200 bg-white p-5 shadow-2xl shadow-violet-200/40">
              <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                <div>
                  <p className="text-sm font-medium text-gray-400">
                    Featured Collection
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-gray-900">
                    Creative Essentials
                  </h3>
                </div>

                <Sparkles className="text-violet-600" size={24} />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="flex aspect-square flex-col justify-between rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 p-5 text-white">
                  <span className="text-sm text-violet-100">01 / DESIGN</span>
                  <div>
                    <p className="text-2xl font-bold">UI Kits</p>
                    <p className="mt-1 text-sm text-violet-100">Creative assets</p>
                  </div>
                </div>

                <div className="flex aspect-square flex-col justify-between rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 p-5 text-white">
                  <span className="text-sm text-white/80">02 / GRAPHICS</span>
                  <div>
                    <p className="text-2xl font-bold">Graphics</p>
                    <p className="mt-1 text-sm text-white/80">Visual resources</p>
                  </div>
                </div>

                <div className="flex aspect-square flex-col justify-between rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 p-5 text-white">
                  <span className="text-sm text-emerald-100">03 / DIGITAL</span>
                  <div>
                    <p className="text-2xl font-bold">Templates</p>
                    <p className="mt-1 text-sm text-emerald-100">Ready to use</p>
                  </div>
                </div>

                <div className="flex aspect-square flex-col justify-between rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 p-5 text-white">
                  <span className="text-sm text-blue-100">04 / DEVELOPER</span>
                  <div>
                    <p className="text-2xl font-bold">Code</p>
                    <p className="mt-1 text-sm text-blue-100">Developer tools</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-gray-50 p-4">
                <div>
                  <p className="text-sm text-gray-500">Your next idea starts here</p>
                  <p className="font-semibold text-gray-900">Explore PixelMart</p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 text-white">
                  <ArrowRight size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <PopularCategories />
      <FeaturedProducts />
      <WhyChooseUs />
      <SellerCTA />
      <Footer />
    </main>
  );
};

export default HomePage;
