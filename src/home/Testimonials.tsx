import { Star } from "lucide-react";
import Image from "next/image";

type Review = {
  id: number;
  name: string;
  country: string;
  image: string;
  review: string;
};

const reviews: Review[] = [
  {
    id: 1,
    name: "Sophia Johnson",
    country: "USA",
    image: "/img/us1.jpg",
    review:
      "Travel Explorer made my dream vacation unforgettable. Everything was perfectly organized.",
  },
  {
    id: 2,
    name: "James Wilson",
    country: "Canada",
    image: "/img/us2.png",
    review:
      "Amazing destinations and outstanding customer support. Highly recommended!",
  },
  {
    id: 3,
    name: "Emma Brown",
    country: "Australia",
    image: "/img/us3.png",
    review:
      "The booking process was smooth and the travel guides were extremely helpful.",
  },
];

const Testimonials = (): React.JSX.Element => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-widest text-teal-600">
            Testimonials
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            What Our Travelers Say
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Thousands of happy travelers trust Travel Explorer to create
            unforgettable travel memories.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-3xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-5 flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="mb-8 text-gray-600 italic">
                "{review.review}"
              </p>

              <div className="flex items-center gap-4">
                <Image
                  src={review.image}
                  alt={review.name}
                  width={60}
                  height={60}
                  className="rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-gray-900">
                    {review.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {review.country}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;