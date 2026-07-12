import Image from "next/image";
import { ArrowRight, MapPin, Star } from "lucide-react";
import Link from "next/link";

type Destination = {
  id: number;
  title: string;
  country: string;
  image: string;
  rating: number;
  price: number;
};

const destinations: Destination[] = [
  {
    id: 1,
    title: "Bali Beach",
    country: "Indonesia",
    image: "/img/bali.jpg",
    rating: 4.9,
    price: 950,
  },
  {
    id: 2,
    title: "Swiss Alps",
    country: "Switzerland",
    image: "/img/Swe.jpg",
    rating: 4.8,
    price: 1800,
  },
  {
    id: 3,
    title: "Eiffel Tower",
    country: "France",
    image: "/img/Paris.jpg",
    rating: 4.7,
    price: 1500,
  },
  {
    id: 4,
    title: "Maldives Resort",
    country: "Maldives",
    image: "/img/maldivs.jpg",
    rating: 5.0,
    price: 2200,
  },
];

const PopularDestinations = (): React.JSX.Element => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-widest text-teal-600">
            Popular Destinations
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Explore The World's Best Places
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover breathtaking destinations, unforgettable experiences, and
            the most loved travel locations around the world.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {destinations.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-semibold shadow">
                  <Star
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  {item.rating}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4 p-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-2 text-gray-500">
                    <MapPin size={18} />
                    <span>{item.country}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Starting From</p>

                    <h4 className="text-xl font-bold text-teal-600">
                      ${item.price}
                    </h4>
                  </div>

                  <Link
                    href={`/destination/${item.id}`}
                    className="flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-white transition hover:bg-teal-700"
                  >
                    Details
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="mt-14 text-center">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-8 py-4 font-semibold text-white transition hover:bg-teal-600"
          >
            View All Destinations
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;