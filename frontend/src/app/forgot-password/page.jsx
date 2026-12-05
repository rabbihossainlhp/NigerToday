"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { authService } from "@/services/authService";

const LOGO_SRC = "/upload/bg_logo.png";

const passwordRequirements = "At least 8 characters, including a letter and a number.";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");

    if (step === "email" && !email.trim()) {
      setError("Enter the email address associated with your account.");
      return;
    }

    if (step === "code" && !/^\d{6}$/.test(code.trim())) {
      setError("Enter the 6-digit code from your email.");
      return;
    }

    if (step === "password") {
      if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
        setError(passwordRequirements);
        return;
      }
      if (password !== confirmPassword) {
        setError("The passwords do not match.");
        return;
      }
    }

    setSubmitting(true);
    try {
      if (step === "email") {
        await authService.forgotPassword(email.trim());
        setStep("code");
        setNotice("If the account is eligible, a reset code has been sent to your email.");
      } else if (step === "code") {
        await authService.verifyPasswordResetCode(email.trim(), code.trim());
        setStep("password");
        setNotice("Code verified. Choose a new password.");
      } else {
        await authService.resetPassword(email.trim(), password);
        setStep("complete");
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const resendCode = async () => {
    setError("");
    setNotice("");
    setSubmitting(true);
    try {
      await authService.forgotPassword(email.trim());
      setCode("");
      setNotice("A new reset code has been sent to your email.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const heading =
    step === "email"
      ? "Forgot your password?"
      : step === "code"
        ? "Check your email"
        : step === "password"
          ? "Choose a new password"
          : "Password reset complete";

  const description =
    step === "email"
      ? "Enter your account email and we’ll send you a reset code."
      : step === "code"
        ? `Enter the 6-digit code sent to ${email}.`
        : step === "password"
          ? "Choose a strong password for your NigerToday account."
          : "Your password has been updated. You can now sign in.";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4 sm:p-8">
      <section className="w-full max-w-md space-y-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="relative h-16 w-24">
          <Image
            src={LOGO_SRC}
            alt="NigerToday TV Logo"
            fill
            className="object-contain object-left"
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{heading}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
        </div>

        {step === "complete" ? (
          <div className="space-y-5">
            <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700" role="status">
              Password reset successful.
            </p>
            <Button href="/login" variant="brand" className="w-full">
              Back to log in
            </Button>
          </div>
        ) : (
          <form className="space-y-5" onSubmit={handleSubmit}>
            {step === "email" && (
              <div>
                <label htmlFor="reset-email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Email address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
                />
              </div>
            )}

            {step === "code" && (
              <>
                <div>
                  <label htmlFor="reset-code" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    6-digit code
                  </label>
                  <input
                    id="reset-code"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    value={code}
                    onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
                    autoComplete="one-time-code"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm tracking-[0.3em] text-slate-900 outline-none transition-all focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
                  />
                </div>
                <button
                  type="button"
                  onClick={resendCode}
                  disabled={submitting}
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 disabled:opacity-50"
                >
                  Send a new code
                </button>
              </>
            )}

            {step === "password" && (
              <>
                <div>
                  <label htmlFor="new-password" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    New password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    aria-describedby="password-requirements"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
                  />
                  <p id="password-requirements" className="mt-2 text-xs text-slate-500">
                    {passwordRequirements}
                  </p>
                </div>
                <div>
                  <label htmlFor="confirm-password" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Confirm new password
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
                  />
                </div>
              </>
            )}

            {notice && <p className="text-sm text-emerald-700" role="status">{notice}</p>}
            {error && <p className="text-sm text-rose-600" role="alert">{error}</p>}

            <Button
              type="submit"
              variant="brand"
              disabled={submitting}
              className="w-full py-3.5"
            >
              {submitting
                ? "Please wait..."
                : step === "email"
                  ? "Send reset code"
                  : step === "code"
                    ? "Verify code"
                    : "Reset password"}
            </Button>
          </form>
        )}

        {step !== "complete" && (
          <p className="text-center text-sm text-slate-500">
            Remember your password?{" "}
            <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Back to log in
            </Link>
          </p>
        )}
      </section>
    </main>
  );
}
