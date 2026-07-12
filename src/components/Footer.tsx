import Link from "next/link";
import { Mail, MapPin, Phone, MapPinned } from "lucide-react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = (): React.JSX.Element => {
  return (
    <footer className="bg-slate-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Description */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-teal-600 p-3 text-white shadow-lg">
                <MapPinned size={24} />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">
                  Travel Explorer
                </h2>
                <p className="text-sm text-gray-400">
                  Discover Amazing Destinations
                </p>
              </div>
            </div>

            <p className="leading-7 text-gray-400">
              Explore breathtaking destinations, discover new adventures, and
              create unforgettable travel memories with Travel Explorer.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <Link href="/" className="transition hover:text-teal-400">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/explore"
                  className="transition hover:text-teal-400"
                >
                  Explore
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="transition hover:text-teal-400"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/blog"
                  className="transition hover:text-teal-400"
                >
                  Blog
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-teal-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Contact
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="text-teal-400" size={20} />
                <span>Dhaka, Bangladesh</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-teal-400" size={20} />
                <span>+880 1712-345678</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-teal-400" size={20} />
                <span>support@travelexplorer.com</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Follow Us
            </h3>

            <p className="mb-5 text-gray-400">
              Stay connected and get the latest travel inspiration.
            </p>

            <div className="flex items-center gap-4">
              <Link
                href="https://facebook.com"
                target="_blank"
                className="rounded-full bg-slate-800 p-3 transition duration-300 hover:bg-teal-600"
              >
                <FaFacebookF size={18} />
              </Link>

              <Link
                href="https://instagram.com"
                target="_blank"
                className="rounded-full bg-slate-800 p-3 transition duration-300 hover:bg-teal-600"
              >
                <FaInstagram size={18} />
              </Link>

              <Link
                href="https://linkedin.com"
                target="_blank"
                className="rounded-full bg-slate-800 p-3 transition duration-300 hover:bg-teal-600"
              >
                <FaLinkedinIn size={18} />
              </Link>

              <Link
                href="https://github.com"
                target="_blank"
                className="rounded-full bg-slate-800 p-3 transition duration-300 hover:bg-teal-600"
              >
                <FaGithub size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} Travel Explorer. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;