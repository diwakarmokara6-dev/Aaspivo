
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  UserRound,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
} from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (name.trim().length < 2) {
      setMessage("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setMessage("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(
      "Your details are valid. Account creation and SMS OTP verification will be enabled after backend integration."
    );
  }

  return (
    <div className="page-shell">
      <div className="mx-auto max-w-lg">
        <div className="rounded-[32px] border border-gray-100 bg-white p-7 shadow-xl shadow-gray-100/70 sm:p-10">
          <Link href="/" className="text-2xl font-black text-gray-950">
            aaspivo<span className="text-orange-500">.</span>
          </Link>

          <div className="mt-9">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Join your neighbourhood
            </p>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-gray-950">
              Create your account
            </h1>
            <p className="mt-3 text-sm leading-6 text-gray-500">
              Discover nearby stores and shop from your local businesses.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Full name
              </label>

              <div className="flex items-center rounded-2xl border border-gray-200 px-4 transition focus-within:border-orange-400">
                <UserRound size={18} className="shrink-0 text-gray-400" />
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your full name"
                  className="w-full bg-transparent px-3 py-4 text-sm text-gray-900 outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="mobile"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Mobile number
              </label>

              <div className="flex items-center rounded-2xl border border-gray-200 px-4 transition focus-within:border-orange-400">
                <Phone size={18} className="shrink-0 text-gray-400" />
                <span className="ml-3 border-r border-gray-200 pr-3 text-sm font-semibold text-gray-700">
                  +91
                </span>
                <input
                  id="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  required
                  value={mobile}
                  onChange={(event) =>
                    setMobile(event.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Enter mobile number"
                  className="w-full bg-transparent px-3 py-4 text-sm text-gray-900 outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Create password
              </label>

              <div className="flex items-center rounded-2xl border border-gray-200 px-4 transition focus-within:border-orange-400">
                <LockKeyhole size={18} className="shrink-0 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full bg-transparent px-3 py-4 text-sm text-gray-900 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-gray-400 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Confirm password
              </label>

              <div className="flex items-center rounded-2xl border border-gray-200 px-4 transition focus-within:border-orange-400">
                <LockKeyhole size={18} className="shrink-0 text-gray-400" />
                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  placeholder="Enter password again"
                  className="w-full bg-transparent px-3 py-4 text-sm text-gray-900 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gray-950 py-4 font-bold text-white transition hover:bg-orange-500"
            >
              Create account <ArrowRight size={18} />
            </button>
          </form>

          {message && (
            <p
              role="status"
              className="mt-5 rounded-2xl bg-orange-50 p-4 text-sm leading-6 text-orange-800"
            >
              {message}
            </p>
          )}

          <p className="mt-7 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-orange-600 hover:text-orange-700"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
