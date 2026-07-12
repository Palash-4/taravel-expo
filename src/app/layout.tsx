import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navber";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Travel Explorer",
  description: "Discover Amazing Destinations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main className="pt-20">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}