"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQItem = {
  id: number;
  question: string;
  answer: string;
};

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "How do I book a destination?",
    answer:
      "Simply explore your preferred destination, view its details, and follow the booking instructions after logging into your account.",
  },
  {
    id: 2,
    question: "Can I cancel my booking?",
    answer:
      "Yes. Cancellation depends on the destination and booking policy. You can manage your bookings from your dashboard.",
  },
  {
    id: 3,
    question: "Do you offer international destinations?",
    answer:
      "Yes. Travel Explorer offers destinations from Asia, Europe, America, Africa, and Oceania.",
  },
  {
    id: 4,
    question: "Is online payment secure?",
    answer:
      "Absolutely. We use secure payment gateways and industry-standard encryption to protect your information.",
  },
];

const FAQ = (): React.JSX.Element => {
  const [active, setActive] = useState<number | null>(1);

  const toggleFAQ = (id: number): void => {
    setActive(active === id ? null : id);
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-4xl px-5">
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-widest text-teal-600">
            FAQ
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Find answers to the most common questions about Travel Explorer.
          </p>
        </div>

        <div className="space-y-5">
          {faqData.map((faq) => (
            <div
              key={faq.id}
              className="overflow-hidden rounded-2xl bg-white shadow-lg"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition duration-300 ${
                    active === faq.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {active === faq.id && (
                <div className="border-t px-6 py-5 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;