"use client";

import { Send } from "lucide-react";

const Newsletter = (): React.JSX.Element => {
  return (
    <section className="bg-gradient-to-r from-teal-600 to-cyan-600 py-20">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white/10 p-10 text-center backdrop-blur-lg">
        <h2 className="text-4xl font-bold text-white">
          Subscribe to Our Newsletter
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-100">
          Stay updated with the latest travel destinations, exclusive offers,
          and expert travel tips delivered directly to your inbox.
        </p>

        <form className="mx-auto mt-10 flex max-w-2xl flex-col gap-4 md:flex-row">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 rounded-xl border border-white/30 bg-white px-5 py-4 outline-none"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-8 py-4 font-semibold text-white transition hover:bg-black"
          >
            Subscribe
            <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;