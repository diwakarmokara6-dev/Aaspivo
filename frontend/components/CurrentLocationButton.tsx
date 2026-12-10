
"use client";

import { useState } from "react";
import { Crosshair, LoaderCircle } from "lucide-react";
import type { SelectedLocation } from "@/lib/location";

type CurrentLocationButtonProps = {
  onLocationSelect: (location: SelectedLocation) => void;
};

export default function CurrentLocationButton({
  onLocationSelect,
}: CurrentLocationButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function detectLocation() {
    setError("");

    if (!navigator.geolocation) {
      setError("Location is not supported by this browser.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onLocationSelect({
          label: "Current location",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLoading(false);
      },
      () => {
        setError(
          "Location permission was denied or your location could not be detected."
        );
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={detectLocation}
        disabled={loading}
        className="flex w-full items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50 p-4 text-left transition hover:border-orange-300 hover:bg-orange-100 disabled:cursor-wait disabled:opacity-70"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-orange-600">
          {loading ? (
            <LoaderCircle size={20} className="animate-spin" />
          ) : (
            <Crosshair size={20} />
          )}
        </span>

        <span className="flex-1">
          <span className="block text-sm font-bold text-gray-900">
            {loading ? "Detecting location..." : "Use current location"}
          </span>

          <span className="mt-1 block text-xs text-gray-500">
            Allow your browser to access your location
          </span>
        </span>
      </button>

      {error && (
        <p className="mt-2 text-xs leading-5 text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
