import {
  Globe2,
  ShieldCheck,
  Wallet,
  Headphones,
  Plane,
  BadgeCheck,
} from "lucide-react";

type Feature = {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
};

const features: Feature[] = [
  {
    id: 1,
    title: "Worldwide Destinations",
    description: "Discover amazing places from every corner of the world.",
    icon: <Globe2 size={40} />,
  },
  {
    id: 2,
    title: "Secure Booking",
    description: "Safe and secure booking with trusted travel partners.",
    icon: <ShieldCheck size={40} />,
  },
  {
    id: 3,
    title: "Best Price Guarantee",
    description: "Enjoy affordable prices with premium travel experiences.",
    icon: <Wallet size={40} />,
  },
  {
    id: 4,
    title: "24/7 Support",
    description: "Friendly customer support whenever you need assistance.",
    icon: <Headphones size={40} />,
  },
  {
    id: 5,
    title: "Expert Travel Guides",
    description: "Travel confidently with recommendations from experts.",
    icon: <Plane size={40} />,
  },
  {
    id: 6,
    title: "Trusted by Thousands",
    description: "Thousands of travelers trust Travel Explorer every year.",
    icon: <BadgeCheck size={40} />,
  },
];

const WhyChooseUs = (): React.JSX.Element => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-widest text-teal-600">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Why Travelers Love Travel Explorer
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            We provide unforgettable travel experiences with trusted services,
            affordable prices, and worldwide destinations.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group rounded-3xl bg-gray-50 p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:bg-teal-600"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-teal-100 p-4 text-teal-600 transition group-hover:bg-white">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-2xl font-bold text-gray-900 transition group-hover:text-white">
                {feature.title}
              </h3>

              <p className="text-gray-600 transition group-hover:text-gray-100">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;