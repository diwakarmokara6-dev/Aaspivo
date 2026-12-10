
"use client";

import { useState } from "react";
import { X, Search, MapPin } from "lucide-react";
import type { SelectedLocation } from "@/lib/location";
import PopularLocations from "./PopularLocations";
import CurrentLocationButton from "./CurrentLocationButton";

type LocationSelectorProps = {
  open: boolean;
  onClose: () => void;
  onSelect: (location: SelectedLocation) => void;
};

export default function LocationSelector({
  open,
  onClose,
  onSelect,
}: LocationSelectorProps) {
  const [search, setSearch] = useState("");

  if (!open) return null;

  function selectLocation(location: SelectedLocation) {
    onSelect(location);
    setSearch("");
    onClose();
  }

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = search.trim();

    if (!value) return;

    selectLocation({ label: value });
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="location-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <MapPin size={23} />
            </div>

            <h2
              id="location-title"
              className="text-2xl font-black tracking-tight text-gray-950"
            >
              Choose your location
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Find nearby shops and discover what's around you.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close location selector"
            className="rounded-full bg-gray-100 p-2 text-gray-600 transition hover:bg-gray-200"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSearch} className="mt-7">
          <div className="flex items-center gap-3 rounded-2xl border border-gray-200 px-4 transition focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
            <Search size={19} className="shrink-0 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search city, area or PIN code"
              className="w-full bg-transparent py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              autoFocus
            />

            {search.trim() && (
              <button
                type="submit"
                className="rounded-full bg-orange-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-orange-600"
              >
                Select
              </button>
            )}
          </div>
        </form>

        <div className="mt-5">
          <CurrentLocationButton
            onLocationSelect={selectLocation}
          />
        </div>

        <PopularLocations
          search={search}
          onSelect={(location) =>
            selectLocation({ label: location })
          }
        />

        <p className="mt-5 text-center text-xs leading-5 text-gray-400">
          Your selected location is saved on this device.
        </p>
      </div>
    </div>
  );
}
