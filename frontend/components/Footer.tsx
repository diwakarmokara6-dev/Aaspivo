
import Link from "next/link";
import {
  Camera,
  MessageCircle,
  Globe,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 bg-gray-950 text-white">
      <div className="section-wrap py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="text-3xl font-black tracking-tight">
              aaspivo<span className="text-orange-500">.</span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              Discover neighbourhood shops, explore products and support
              local businesses. Everything nearby, made easier.
            </p>

            <div className="mt-7 flex gap-3">
              {[Camera, MessageCircle, Globe].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label="Social media"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-gray-300 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-bold">Explore</h3>
            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <Link href="/" className="transition hover:text-orange-400">
                Home
              </Link>
              <Link href="/shops" className="transition hover:text-orange-400">
                Nearby Shops
              </Link>
              <Link href="/cart" className="transition hover:text-orange-400">
                Shopping Cart
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-bold">Account</h3>
            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <Link href="/login" className="transition hover:text-orange-400">
                Login
              </Link>
              <Link
                href="/register"
                className="transition hover:text-orange-400"
              >
                Create Account
              </Link>
              <a
                href="mailto:support@aaspivo.com"
                className="transition hover:text-orange-400"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-gray-800 pt-7 text-xs text-gray-500 sm:flex-row">
          <p>© 2026 Aaspivo. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <MapPin size={14} />
            Built for neighbourhoods.
          </p>
        </div>
      </div>
    </footer>
  );
}
