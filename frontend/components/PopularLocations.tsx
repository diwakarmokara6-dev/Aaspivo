
"use client";

import { MapPin } from "lucide-react";

type PopularLocationsProps = {
  onSelect: (location: string) => void;
  search: string;
};

const popularLocations = [
  "City Centre",
  "Main Market",
  "MG Road",
  "Railway Station Area",
  "Bus Stand Area",
  "Market Street",
];

export default function PopularLocations({
  onSelect,
  search,
}: PopularLocationsProps) {
  const filteredLocations = popularLocations.filter((location) =>
    location.toLowerCase().includes(search.trim().toLowerCase())
  );

  if (filteredLocations.length === 0) {
    return (
      <p className="px-2 py-5 text-center text-sm text-gray-500">
        No matching suggestions. You can search and select your own area.
      </p>
    );
  }

  return (
    <div className="mt-5">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-gray-400">
        Suggested locations
      </p>

      <div className="space-y-1">
        {filteredLocations.map((location) => (
          <button
            key={location}
            type="button"
            onClick={() => onSelect(location)}
            className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition hover:bg-orange-50"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-orange-600">
              <MapPin size={18} />
            </span>

            <span className="text-sm font-semibold text-gray-800">
              {location}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
