"use client";

import Image from "next/image";
import { Search, MapPin, ArrowRight } from "lucide-react";

const Hero = (): React.JSX.Element => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-cyan-100">
      {/* Background Blur */}
      <div className="absolute left-10 top-24 h-72 w-72 rounded-full bg-teal-300/30 blur-3xl"></div>
      <div className="absolute right-10 bottom-20 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl"></div>

      <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center gap-16 px-6 pt-32 pb-16 lg:flex-row">
        {/* Left Content */}
        <div className="flex-1">
          <span className="inline-flex items-center rounded-full bg-teal-100 px-4 py-2 text-sm font-medium text-teal-700">
            🌍 Explore the World with Confidence
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-gray-900 lg:text-7xl">
            Discover <span className="text-teal-600">Amazing</span>
            <br />
            Destinations
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Travel Explorer helps you discover breathtaking destinations,
            compare travel experiences, and plan unforgettable adventures
            around the world.
          </p>

          {/* Search Box */}
          <div className="mt-10 flex max-w-xl flex-col gap-4 rounded-2xl bg-white p-4 shadow-xl lg:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border px-4">
              <Search className="text-gray-500" size={20} />

              <input
                type="text"
                placeholder="Search destinations..."
                className="w-full py-3 outline-none"
              />
            </div>

            <button className="rounded-xl bg-teal-600 px-8 py-3 font-semibold text-white transition hover:bg-teal-700">
              Explore
            </button>
          </div>

          {/* Popular Places */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="text-sm text-gray-500">
              Popular Searches:
            </span>

            {["Bali", "Paris", "Maldives", "Switzerland"].map((item) => (
              <span
                key={item}
                className="rounded-full bg-white px-4 py-2 text-sm shadow"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-xl bg-teal-600 px-7 py-4 font-semibold text-white transition hover:bg-teal-700">
              Explore Now
              <ArrowRight size={18} />
            </button>

            <button className="rounded-xl border border-gray-300 px-7 py-4 font-semibold transition hover:bg-gray-100">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex-1">
          <div className="overflow-hidden rounded-[40px] shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200"
              alt="Travel"
              width={700}
              height={800}
              className="h-[650px] w-full object-cover"
              priority
            />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center gap-3">
              <MapPin className="text-teal-600" />

              <div>
                <h4 className="font-bold text-gray-900">
                  Bali, Indonesia
                </h4>

                <p className="text-sm text-gray-500">
                  Top Destination 2026
                </p>
              </div>
            </div>
          </div>

          {/* Rating Card */}
          <div className="absolute -top-5 right-5 rounded-2xl bg-white p-5 shadow-xl">
            <h3 className="text-3xl font-bold text-teal-600">
              4.9★
            </h3>

            <p className="text-sm text-gray-500">
              20K+ Happy Travelers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;