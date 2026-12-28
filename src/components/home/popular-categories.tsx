
import Link from "next/link";
import {
  ArrowUpRight,
  Palette,
  LayoutTemplate,
  Image,
  Type,
  Code2,
  BookOpen,
  Puzzle,
} from "lucide-react";

const categories = [
  {
    name: "UI Kits",
    description: "Beautiful interface designs",
    slug: "ui-kits",
    icon: Palette,
    color: "bg-violet-100 text-violet-600",
  },
  {
    name: "Templates",
    description: "Ready-to-use templates",
    slug: "templates",
    icon: LayoutTemplate,
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Graphics",
    description: "Creative visual assets",
    slug: "graphics",
    icon: Image,
    color: "bg-orange-100 text-orange-600",
  },
  {
    name: "Fonts",
    description: "Unique typography styles",
    slug: "fonts",
    icon: Type,
    color: "bg-pink-100 text-pink-600",
  },
  {
    name: "Code & Scripts",
    description: "Tools for developers",
    slug: "code-scripts",
    icon: Code2,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    name: "E-books",
    description: "Knowledge and resources",
    slug: "ebooks",
    icon: BookOpen,
    color: "bg-amber-100 text-amber-600",
  },
  {
    name: "Plugins",
    description: "Extend your workflow",
    slug: "plugins",
    icon: Puzzle,
    color: "bg-indigo-100 text-indigo-600",
  },
];

const PopularCategories = () => {
  return (
    <section className="border-t border-gray-100 bg-gray-50/70 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
              Explore Marketplace
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">
              Browse by Category
            </h2>

            <p className="mt-3 max-w-lg text-gray-500">
              Find the perfect digital resources for your next creative project.
            </p>
          </div>

          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 transition hover:gap-3"
          >
            View all categories
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="group rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${category.color}`}
                  >
                    <Icon size={23} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-gray-300 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-600"
                  />
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-900">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;
