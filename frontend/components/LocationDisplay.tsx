
"use client";

import { MapPin, ChevronDown } from "lucide-react";

type LocationDisplayProps = {
  location: string;
  onClick: () => void;
};

export default function LocationDisplay({
  location,
  onClick,
}: LocationDisplayProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex max-w-full items-center gap-3 rounded-2xl border border-orange-100 bg-white px-4 py-3 text-left transition hover:border-orange-300 hover:bg-orange-50"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
        <MapPin size={19} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-400">
          Delivering to
        </span>
        <span className="block truncate text-sm font-bold text-gray-900">
          {location || "Choose location"}
        </span>
      </span>

      <ChevronDown size={17} className="shrink-0 text-gray-400" />
    </button>
  );
}
