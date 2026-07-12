"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type StatisticsData = {
  name: string;
  value: number;
};

const data: StatisticsData[] = [
  {
    name: "Asia",
    value: 85,
  },
  {
    name: "Europe",
    value: 70,
  },
  {
    name: "America",
    value: 65,
  },
  {
    name: "Africa",
    value: 45,
  },
  {
    name: "Oceania",
    value: 35,
  },
];

const Statistics = (): React.JSX.Element => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-widest text-teal-600">
            Travel Statistics
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Explore Our Journey
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Thousands of travelers trust Travel Explorer to discover the world's
            most beautiful destinations.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
            <h3 className="text-5xl font-bold text-teal-600">120+</h3>
            <p className="mt-3 text-gray-600">Destinations</p>
          </div>

          <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
            <h3 className="text-5xl font-bold text-teal-600">60K+</h3>
            <p className="mt-3 text-gray-600">Happy Travelers</p>
          </div>

          <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
            <h3 className="text-5xl font-bold text-teal-600">45+</h3>
            <p className="mt-3 text-gray-600">Countries</p>
          </div>

          <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
            <h3 className="text-5xl font-bold text-teal-600">4.9★</h3>
            <p className="mt-3 text-gray-600">Average Rating</p>
          </div>
        </div>

        {/* Chart */}
        <div className="rounded-3xl bg-white p-8 shadow-xl">
          <h3 className="mb-8 text-center text-2xl font-bold text-gray-900">
            Popular Travel Regions
          </h3>

          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <Tooltip />

                <Bar
                  dataKey="value"
                  fill="#0d9488"
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;