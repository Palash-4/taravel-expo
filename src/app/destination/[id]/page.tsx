import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Calendar, ArrowLeft } from "lucide-react";
import { destinations } from "@/data/destinations";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function DestinationDetails({
  params,
}: PageProps): Promise<React.JSX.Element> {
  const { id } = await params;

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return (
      <div className="flex h-screen items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Destination Not Found
        </h1>
      </div>
    );
  }

  return (
    <main className="bg-gray-50 pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-5">

        {/* Back Button */}
        <Link
          href="/explore"
          className="mb-8 inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-3 font-semibold text-white transition hover:bg-teal-700"
        >
          <ArrowLeft size={18} />
          Back to Explore
        </Link>

        {/* Main Section */}
        <div className="grid gap-10 lg:grid-cols-2">

          {/* Image */}
          <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
            <Image
              src={destination.image}
              alt={destination.title}
              width={700}
              height={600}
              className="h-[550px] w-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div>

            <h1 className="text-5xl font-bold text-gray-900">
              {destination.title}
            </h1>

            {/* Info */}
            <div className="mt-6 flex flex-wrap gap-6">

              <div className="flex items-center gap-2">
                <MapPin className="text-teal-600" size={22} />
                <span className="text-lg font-medium text-gray-800">
                  {destination.country}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Star
                  size={22}
                  className="fill-yellow-400 text-yellow-400"
                />
                <span className="text-lg font-medium text-gray-800">
                  {destination.rating}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="text-teal-600" size={22} />
                <span className="text-lg font-medium text-gray-800">
                  {destination.season}
                </span>
              </div>

            </div>

            {/* Price */}
            <h2 className="mt-8 text-5xl font-bold text-teal-600">
              ${destination.price}
            </h2>

            {/* Description */}
            <p className="mt-8 leading-9 text-gray-700">
              {destination.title} is one of the most beautiful destinations in{" "}
              {destination.country}. Enjoy breathtaking landscapes,
              unforgettable experiences, delicious local food, amazing culture,
              and exciting adventures. Travel Explorer helps you discover the
              best places with comfort and confidence.
            </p>

            {/* Cards */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2">

              <div className="rounded-2xl bg-white p-6 shadow-md">
                <h3 className="text-gray-500 font-semibold">
                  Best Season
                </h3>

                <p className="mt-3 text-2xl font-bold text-gray-900">
                  {destination.season}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-md">
                <h3 className="text-gray-500 font-semibold">
                  Average Rating
                </h3>

                <p className="mt-3 text-2xl font-bold text-gray-900">
                  ⭐ {destination.rating}
                </p>
              </div>

            </div>

            {/* Button */}
            <button className="mt-10 rounded-xl bg-teal-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-teal-700">
              Book Now
            </button>

          </div>
        </div>

        {/* Overview */}
        <div className="mt-20 rounded-3xl bg-white p-10 shadow-xl">

          <h2 className="mb-6 text-3xl font-bold text-gray-900">
            Destination Overview
          </h2>

          <p className="leading-9 text-gray-700">
            Discover the beauty of <strong>{destination.title}</strong>. This
            destination offers breathtaking scenery, exciting adventures,
            cultural experiences, local cuisine, and unforgettable memories.
            Whether you are traveling with family, friends, or alone, this is
            one of the perfect places to explore.
          </p>

        </div>

      </div>
    </main>
  );
}