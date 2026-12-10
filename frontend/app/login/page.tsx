
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, LockKeyhole, Phone } from "lucide-react";

export default function LoginPage() {
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setMessage("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    setMessage(
      "Your number is valid. SMS OTP login will be enabled after backend integration."
    );
  }

  return (
    <div className="page-shell">
      <div className="mx-auto max-w-md">
        <div className="rounded-[32px] border border-gray-100 bg-white p-7 shadow-xl shadow-gray-100/70 sm:p-10">
          <Link href="/" className="text-2xl font-black text-gray-950">
            aaspivo<span className="text-orange-500">.</span>
          </Link>

          <div className="mt-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Welcome back
            </p>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-gray-950">
              Login to Aaspivo
            </h1>
            <p className="mt-3 text-sm leading-6 text-gray-500">
              Enter your mobile number to continue to your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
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

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gray-950 py-4 font-bold text-white transition hover:bg-orange-500"
            >
              Continue <ArrowRight size={18} />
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

          <div className="mt-7 flex items-start gap-3 rounded-2xl bg-gray-50 p-4">
            <LockKeyhole size={18} className="mt-0.5 shrink-0 text-gray-500" />
            <p className="text-xs leading-5 text-gray-500">
              Your account will be protected with mobile OTP verification
              when authentication is connected.
            </p>
          </div>

          <p className="mt-8 text-center text-sm text-gray-500">
            New to Aaspivo?{" "}
            <Link
              href="/register"
              className="font-bold text-orange-600 hover:text-orange-700"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
