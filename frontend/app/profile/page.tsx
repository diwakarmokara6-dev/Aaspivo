
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  Settings,
  LogOut,
  Save,
  Pencil,
  ChevronRight,
} from "lucide-react";

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
  });

  function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    localStorage.setItem("aaspivo-profile", JSON.stringify(form));
    setEditing(false);
    setSaved(true);
  }

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <section className="mx-auto max-w-6xl px-5 py-10 pb-28 md:px-8 md:py-16">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e56b35]">
            Your AASPIVO account
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-neutral-900">
            My Profile
          </h1>
          <p className="mt-3 text-sm text-neutral-500">
            Manage your personal information and shopping preferences.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* PROFILE SIDEBAR */}
          <aside className="h-fit rounded-[26px] border border-black/[.06] bg-white p-6">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f8e9df] text-[#e56b35]">
                <UserRound size={36} />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-neutral-900">
                My Account
              </h2>
              <p className="mt-1 text-xs text-neutral-500">
                Welcome to AASPIVO
              </p>
            </div>

            <div className="mt-7 space-y-2">
              <Link
                href="/profile"
                className="flex items-center gap-3 rounded-xl bg-[#fff2e9] px-4 py-3 text-sm font-semibold text-[#e56b35]"
              >
                <UserRound size={18} />
                Personal information
              </Link>

              <Link
                href="/orders"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-neutral-600 transition hover:bg-neutral-50"
              >
                <Package size={18} />
                My orders
                <ChevronRight className="ml-auto" size={16} />
              </Link>

              <Link
                href="/wishlist"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-neutral-600 transition hover:bg-neutral-50"
              >
                <Heart size={18} />
                My wishlist
                <ChevronRight className="ml-auto" size={16} />
              </Link>

              <Link
                href="/addresses"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-neutral-600 transition hover:bg-neutral-50"
              >
                <MapPin size={18} />
                My addresses
                <ChevronRight className="ml-auto" size={16} />
              </Link>

              <div className="my-3 border-t border-gray-100" />

              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-neutral-600 transition hover:bg-neutral-50"
                onClick={() => setEditing(true)}
              >
                <Settings size={18} />
                Account settings
              </button>
            </div>
          </aside>

          {/* PROFILE FORM */}
          <section className="rounded-[26px] border border-black/[.06] bg-white p-6 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-neutral-900">
                  Personal information
                </h2>
                <p className="mt-2 text-sm text-neutral-500">
                  Keep your contact details up to date.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditing(!editing);
                  setSaved(false);
                }}
                className="flex items-center gap-2 rounded-full border border-black/10 px-4 py-2.5 text-xs font-semibold text-neutral-700 transition hover:border-[#e56b35] hover:text-[#e56b35]"
              >
                <Pencil size={15} />
                {editing ? "Cancel editing" : "Edit profile"}
              </button>
            </div>

            {saved && (
              <div className="mt-6 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
                Your profile information was saved in this browser.
              </div>
            )}

            <form onSubmit={handleSave} className="mt-8 space-y-6">
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs font-semibold text-neutral-600">
                  <UserRound size={15} />
                  Full Name
                </span>
                <input
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                  disabled={!editing}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-black/10 bg-[#fafaf8] px-4 py-4 text-sm outline-none transition focus:border-[#e56b35] disabled:text-neutral-600"
                />
              </label>

              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs font-semibold text-neutral-600">
                  <Mail size={15} />
                  Email Address
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  disabled={!editing}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-black/10 bg-[#fafaf8] px-4 py-4 text-sm outline-none transition focus:border-[#e56b35] disabled:text-neutral-600"
                />
              </label>

              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs font-semibold text-neutral-600">
                  <Phone size={15} />
                  Mobile Number
                </span>
                <input
                  type="tel"
                  value={form.mobile}
                  onChange={(e) =>
                    setForm({ ...form, mobile: e.target.value })
                  }
                  disabled={!editing}
                  placeholder="+91 98765 43210"
                  required
                  className="w-full rounded-xl border border-black/10 bg-[#fafaf8] px-4 py-4 text-sm outline-none transition focus:border-[#e56b35] disabled:text-neutral-600"
                />
              </label>

              {editing && (
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-900 py-4 text-sm font-semibold text-white transition hover:bg-[#e56b35] sm:w-auto sm:px-8"
                >
                  <Save size={17} />
                  Save Changes
                </button>
              )}
            </form>

            <div className="mt-10 border-t border-gray-100 pt-6">
              <button
                type="button"
                onClick={() => alert("Logout will be connected during backend development.")}
                className="flex items-center gap-2 text-sm font-semibold text-red-500 transition hover:text-red-700"
              >
                <LogOut size={17} />
                Sign out
              </button>
            </div>
          </section>
        </div>

        <p className="mt-7 text-center text-xs text-neutral-400">
          Profile preview only. Account authentication and cloud saving will
          be connected during backend development.
        </p>
      </section>
    </main>
  );
}
