import Link from "next/link";
import {
  Palmtree,
  Mountain,
  Building2,
  Trees,
  Landmark,
  Waves,
  ArrowRight,
} from "lucide-react";

type Category = {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
};

const categories: Category[] = [
  {
    id: 1,
    title: "Beach",
    description: "Relax on the world's most beautiful beaches.",
    icon: <Palmtree size={40} />,
  },
  {
    id: 2,
    title: "Mountain",
    description: "Experience breathtaking mountain adventures.",
    icon: <Mountain size={40} />,
  },
  {
    id: 3,
    title: "City",
    description: "Explore vibrant cities full of culture.",
    icon: <Building2 size={40} />,
  },
  {
    id: 4,
    title: "Nature",
    description: "Reconnect with nature and wildlife.",
    icon: <Trees size={40} />,
  },
  {
    id: 5,
    title: "Historical",
    description: "Visit famous historical landmarks.",
    icon: <Landmark size={40} />,
  },
  {
    id: 6,
    title: "Island",
    description: "Escape to tropical island paradise.",
    icon: <Waves size={40} />,
  },
];

const Categories = (): React.JSX.Element => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-widest text-teal-600">
            Travel Categories
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Find Your Perfect Journey
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Choose your favorite travel style and discover amazing destinations
            tailored to your adventure.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-teal-500 hover:bg-teal-600 hover:shadow-2xl"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-teal-100 p-5 text-teal-600 transition-all duration-300 group-hover:bg-white group-hover:text-teal-600">
                {category.icon}
              </div>

              <h3 className="mb-3 text-2xl font-bold text-gray-900 transition group-hover:text-white">
                {category.title}
              </h3>

              <p className="mb-6 text-gray-600 transition group-hover:text-gray-100">
                {category.description}
              </p>

              <Link
                href="/explore"
                className="inline-flex items-center gap-2 font-semibold text-teal-600 transition group-hover:text-white"
              >
                Explore
                <ArrowRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;