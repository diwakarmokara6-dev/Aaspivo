import type { Metadata } from "next";
import "./globals.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CartProvider } from "../components/CartContext";
import { WishlistProvider } from "../components/WishlistContext";

export const metadata: Metadata = {
  title: "AASPIVO | Everything Nearby",
  description:
    "Discover nearby shops and products with AASPIVO.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#faf9f6] text-gray-900 antialiased">
        <CartProvider>
          <WishlistProvider>
            <Navbar />

            <div className="min-h-[70vh] pb-20 md:pb-0">
  {children}
  <Footer />
</div>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}