import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, ArrowRight, Heart } from "lucide-react";

export type Destination = {
  id: number;
  title: string;
  country: string;
  image: string;
  price: number;
  rating: number;
  season: string;
};

type DestinationCardProps = {
  destination: Destination;
};

const DestinationCard = ({
  destination,
}: DestinationCardProps): React.JSX.Element => {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Favorite */}
        <button className="absolute right-4 top-4 rounded-full bg-white p-2 shadow-md transition hover:bg-red-500 hover:text-white">
          <Heart size={18} />
        </button>

        {/* Rating */}
        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 shadow">
          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="text-sm font-semibold">
            {destination.rating}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-5 p-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">
            {destination.title}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-gray-500">
            <MapPin size={18} />
            {destination.country}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Starting From
            </p>

            <h3 className="text-2xl font-bold text-teal-600">
              ${destination.price}
            </h3>
          </div>

          <div className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-700">
            {destination.season}
          </div>
        </div>

        <Link
          href={`/destination/${destination.id}`}
          className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 font-semibold text-white transition hover:bg-teal-700"
        >
          View Details
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
};

export default DestinationCard;