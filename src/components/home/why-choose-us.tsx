
import {
  ShieldCheck,
  Zap,
  Headphones,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Secure Transactions",
    description:
      "Shop confidently with a secure and reliable checkout experience.",
  },
  {
    icon: Zap,
    title: "Instant Downloads",
    description:
      "Get access to your purchased digital products without waiting.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Products",
    description:
      "Discover curated digital resources from talented creators.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Get assistance whenever you need help with your marketplace experience.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="border-y border-gray-100 bg-gray-50/70 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
            The PixelMart Difference
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">
            A Better Way to Discover Digital Products
          </h2>

          <p className="mt-4 leading-7 text-gray-500">
            Everything you need to discover, purchase, and enjoy premium digital resources.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/40"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-950">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
