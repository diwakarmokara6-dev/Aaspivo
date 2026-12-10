
"use client";

import { Search, X } from "lucide-react";

type ProductSearchProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
};

export default function ProductSearch({
  value,
  onChange,
  onSubmit,
  placeholder = "Search groceries, electronics, fashion...",
}: ProductSearchProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.();
      }}
      className="flex w-full items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-2 shadow-sm transition focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100"
    >
      <Search size={20} className="shrink-0 text-orange-500" />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear product search"
          className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <X size={17} />
        </button>
      )}

      <button
        type="submit"
        className="rounded-full bg-gray-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-500"
      >
        Search
      </button>
    </form>
  );
}
