
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Home,
  Store,
  Heart,
  ShoppingCart,
  UserRound,
  MapPin,
  Search,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import LocationSelector from "./LocationSelector";

import {
  getSavedLocation,
  saveLocation,
  type SelectedLocation,
} from "../lib/location";

const navigation = [
  { label: "Home", href: "/", icon: Home },
  { label: "Shops", href: "/shops", icon: Store },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Cart", href: "/cart", icon: ShoppingCart },
  { label: "Profile", href: "/profile", icon: UserRound },
];

export default function Navbar() {
  const pathname = usePathname();

  const { count } = useCart();
  const { count: wishlistCount } = useWishlist();

  const [locationOpen, setLocationOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [location, setLocation] = useState<SelectedLocation | null>(
    null
  );

  useEffect(() => {
    setLocation(getSavedLocation());
  }, []);

  const handleLocationSelect = (selected: SelectedLocation) => {
    setLocation(selected);
    saveLocation(selected);
    setLocationOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const getBadgeCount = (label: string) => {
    if (label === "Cart") return count;
    if (label === "Wishlist") return wishlistCount;
    return 0;
  };

  return (
    <>
      {/* MAIN DESKTOP HEADER */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-200/80 bg-[#fffdf8]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">

          {/* LOGO */}
          <Link href="/" className="shrink-0">
            <span className="text-2xl font-extrabold tracking-tight text-gray-900">
              AASPI<span className="text-orange-500">VO</span>
            </span>
            <span className="block text-[9px] font-medium tracking-[2px] text-gray-500">
              EVERYTHING NEARBY
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 md:flex">
            <Link
              href="/"
              className={`text-sm font-semibold transition-colors ${
                isActive("/")
                  ? "text-orange-600"
                  : "text-gray-600 hover:text-orange-600"
              }`}
            >
              Home
            </Link>

            <Link
              href="/shops"
              className={`text-sm font-semibold transition-colors ${
                isActive("/shops")
                  ? "text-orange-600"
                  : "text-gray-600 hover:text-orange-600"
              }`}
            >
              Explore Shops
            </Link>

            <Link
              href="/search"
              className={`text-sm font-semibold transition-colors ${
                isActive("/search")
                  ? "text-orange-600"
                  : "text-gray-600 hover:text-orange-600"
              }`}
            >
              Discover Products
            </Link>
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-3 md:flex">

            {/* LOCATION */}
            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="flex max-w-[190px] items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 transition hover:border-orange-400"
            >
              <MapPin size={17} className="shrink-0 text-orange-500" />

              <span className="max-w-[115px] truncate text-xs font-semibold text-gray-700">
                {location?.label || "Choose location"}
              </span>

              <ChevronDown size={14} className="shrink-0 text-gray-500" />
            </button>

            {/* SEARCH */}
            <Link
              href="/search"
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
            >
              <Search size={20} />
            </Link>

            {/* WISHLIST */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
            >
              <Heart size={20} />

              {wishlistCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[9px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* CART */}
            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-orange-50 hover:text-orange-600"
            >
              <ShoppingCart size={20} />

              {count > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[9px] font-bold text-white">
                  {count}
                </span>
              )}
            </Link>

            {/* PROFILE */}
            <Link
              href="/profile"
              className="flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-orange-600"
            >
              <UserRound size={16} />
              Account
            </Link>
          </div>

          {/* MOBILE HEADER ACTIONS */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="flex max-w-[145px] items-center gap-1.5 rounded-full bg-orange-50 px-3 py-2 text-xs font-semibold text-gray-700"
            >
              <MapPin size={15} className="shrink-0 text-orange-500" />
              <span className="truncate">
                {location?.label || "Location"}
              </span>
              <ChevronDown size={13} />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 hover:bg-orange-50"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* MOBILE EXTRA MENU */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-100 bg-[#fffdf8] px-5 py-4 md:hidden">
            <Link
              href="/search"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-orange-50"
            >
              <Search size={18} />
              Search Products
            </Link>

            <Link
              href="/shops"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-orange-50"
            >
              <Store size={18} />
              Explore All Shops
            </Link>

            <Link
              href="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-orange-50"
            >
              <UserRound size={18} />
              My Account
            </Link>
          </div>
        )}
      </header>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_20px_rgba(0,0,0,0.06)] backdrop-blur-xl md:hidden">
        <div className="mx-auto grid h-[66px] max-w-xl grid-cols-5 items-center px-1">

          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            const badgeCount = getBadgeCount(item.label);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`relative flex h-full flex-col items-center justify-center gap-1 transition-colors ${
                  active ? "text-orange-600" : "text-gray-500"
                }`}
              >
                <span className="relative">
                  <Icon
                    size={21}
                    strokeWidth={active ? 2.5 : 1.8}
                    className={active ? "text-orange-600" : ""}
                  />

                  {badgeCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[9px] font-bold text-white">
                      {badgeCount}
                    </span>
                  )}
                </span>

                <span className="text-[10px] font-semibold">
                  {item.label}
                </span>

                {active && (
                  <span className="absolute bottom-0 h-[3px] w-7 rounded-t-full bg-orange-500" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* LOCATION SELECTOR */}
      <LocationSelector
        open={locationOpen}
        onClose={() => setLocationOpen(false)}
        onSelect={handleLocationSelect}
      />
    </>
  );
}
