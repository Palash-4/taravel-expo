import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ArrowRight } from "lucide-react";

type Blog = {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
};

const blogs: Blog[] = [
  {
    id: 1,
    title: "Top 10 Beaches You Must Visit",
    description:
      "Discover the world's most beautiful beaches and plan your perfect vacation.",
    image: "/images/blog1.jpg",
    date: "12 July 2026",
  },
  {
    id: 2,
    title: "Budget Travel Tips for Beginners",
    description:
      "Travel smarter with these practical tips to save money without sacrificing experience.",
    image: "/images/blog2.jpg",
    date: "08 July 2026",
  },
  {
    id: 3,
    title: "Best Mountain Adventures",
    description:
      "Explore breathtaking mountain destinations perfect for hiking and nature lovers.",
    image: "/images/blog3.jpg",
    date: "02 July 2026",
  },
];

const Blogs = (): React.JSX.Element => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-widest text-teal-600">
            Travel Blogs
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Latest Travel Stories
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Get inspired with travel tips, destination guides, and unforgettable
            travel experiences.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
                  <CalendarDays size={16} />
                  {blog.date}
                </div>

                <h3 className="mb-3 text-2xl font-bold text-gray-900">
                  {blog.title}
                </h3>

                <p className="mb-6 text-gray-600">
                  {blog.description}
                </p>

                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 font-semibold text-teal-600 hover:text-teal-700"
                >
                  Read More
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;