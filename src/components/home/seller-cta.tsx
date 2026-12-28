
import Link from "next/link";
import { ArrowRight, Store, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const SellerCTA = () => {
  return (
    <section className="bg-white px-5 py-24 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-800 px-8 py-16 md:px-16 lg:py-20">

        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />

        <div className="relative flex flex-col items-center justify-between gap-10 text-center lg:flex-row lg:text-left">

          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
              <Sparkles size={16} />
              Become a Creator
            </div>

            <h2 className="text-3xl font-bold leading-tight text-white md:text-5xl">
              Turn Your Creativity Into Opportunity.
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-violet-100">
              Share your digital products with a growing community.
              Open your store and start your seller journey with PixelMart.
            </p>

            <Link href="/register" className="mt-8 inline-block">
              <Button
                size="lg"
                className="rounded-xl bg-white px-7 font-semibold text-violet-700 hover:bg-violet-50"
              >
                Start Selling
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>

          <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-[36px] border border-white/20 bg-white/10 text-white shadow-2xl backdrop-blur-sm md:h-52 md:w-52">
            <Store size={85} strokeWidth={1.2} />
          </div>

        </div>
      </div>
    </section>
  );
};

export default SellerCTA;
