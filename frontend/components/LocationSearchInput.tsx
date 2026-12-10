
"use client";

import { Search, X } from "lucide-react";

type LocationSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function LocationSearchInput({
  value,
  onChange,
  placeholder = "Search your area or PIN code",
}: LocationSearchInputProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 transition focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
      <Search size={19} className="shrink-0 text-gray-400" />

      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}
