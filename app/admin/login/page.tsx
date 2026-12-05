"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [forgotNotice, setForgotNotice] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      errors.email = "Please enter your institutional email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address (e.g. admin@uap-bd.edu).";
    }

    if (!password) {
      errors.password = "Please enter your password.";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setForgotNotice(false);

    if (!validate()) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Demo credential check so both success and error states are clearly demonstrable
      if (email.trim().toLowerCase() === "admin@uap-bd.edu" && password === "uap1996") {
        setIsSuccess(true);
      } else {
        setFormError(
          "Invalid email or password. Please verify your UAP administrative credentials and try again."
        );
      }
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#F1F5FA] flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="w-full max-w-5xl bg-white rounded-[2rem] shadow-[0_24px_64px_rgba(10,30,58,0.1)] border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT PANEL: University Architectural Visual & Identity */}
        <div className="relative lg:col-span-5 bg-[#0A1E3A] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[260px] lg:min-h-[600px] overflow-hidden">
          {/* Campus Photo Background */}
          <img
            src="/uap-campus-exterior.jpg"
            alt="University of Asia Pacific Permanent Campus"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
          />
          {/* Brand Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg, rgba(10,30,58,0.88) 0%, rgba(2,66,141,0.78) 55%, rgba(188,32,135,0.45) 100%)",
            }}
          />

          {/* Top Lockup */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white p-1.5 shadow-md shrink-0 flex items-center justify-center">
              <img
                src="/uap-logo-transparent.png"
                alt="UAP Crest Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-black tracking-tight leading-none font-heading">
                UNIVERSITY OF ASIA PACIFIC
              </div>
              <div className="text-[11px] text-slate-300 mt-1">
                Knowledge Committed to Excellence
              </div>
            </div>
          </div>

          {/* Bottom Editorial Statement */}
          <div className="relative z-10 mt-10 lg:mt-0">
            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-3 bg-white/15 backdrop-blur-xs text-[10px] font-bold uppercase tracking-widest text-pink-200 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-[#BC2087]" />
              Administrative Portal
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold leading-snug font-heading mb-2">
              Central Content & Campus Management
            </h2>
            <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
              Authorized access for managing official notices, news, academic records, and
              institutional updates.
            </p>
            <div className="mt-6 pt-4 border-t border-white/15 text-[11px] text-slate-300 flex items-center justify-between">
              <span>74/A, Green Road, Dhaka-1215</span>
              <span>Est. 1996</span>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Clean Admin Sign-In Form */}
        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            {/* Back link */}
            <div className="mb-8 flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#02428D] transition-colors no-underline"
              >
                <span>← Back to UAP Website</span>
              </Link>
              <span className="text-[11px] font-semibold text-slate-400">
                UAP Admin v1.0
              </span>
            </div>

            {/* Welcome Heading */}
            <div className="mb-7">
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-3 bg-[#BC2087]/10 text-[#BC2087] text-[11px] font-bold tracking-wider uppercase">
                <span>●</span> Secure Sign In
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#0A1E3A] font-heading tracking-tight mb-1.5">
                Welcome Back
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Sign in with your UAP administrative credentials to continue.
              </p>
            </div>

            {/* Form Error Banner */}
            {formError && (
              <div
                role="alert"
                className="mb-5 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700 font-medium flex items-start gap-2.5"
              >
                <svg
                  className="w-4 h-4 text-red-500 shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{formError}</span>
              </div>
            )}

            {/* Forgot Password Inline Notice */}
            {forgotNotice && (
              <div className="mb-5 rounded-2xl bg-[#EBF3FC] border border-blue-200 px-4 py-3 text-xs text-[#02428D] font-medium">
                Password resets are handled by the UAP IT & Systems Office. Contact{" "}
                <a href="mailto:uapadmin@uap-bd.edu" className="font-bold underline">
                  uapadmin@uap-bd.edu
                </a>{" "}
                for assistance.
              </div>
            )}

            {/* Success State */}
            {isSuccess ? (
              <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-6 text-center">
                <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-base font-bold text-[#0A1E3A] font-heading mb-1">
                  Signed In Successfully
                </h2>
                <p className="text-xs text-slate-600 mb-4">
                  Authenticated as <span className="font-semibold">{email}</span>.
                </p>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 text-xs font-bold text-white px-5 py-2.5 rounded-full no-underline"
                  style={{ background: "#02428D" }}
                >
                  Go to Admin Dashboard →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Email Field */}
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-xs font-bold text-[#0A1E3A] mb-1.5"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <svg
                      className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <input
                      id="admin-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="admin@uap-bd.edu"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={`w-full pl-11 pr-4 py-3 text-sm rounded-2xl bg-[#F8FAFC] border text-[#0A1E3A] placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all ${
                        fieldErrors.email
                          ? "border-red-400 focus:border-red-500"
                          : "border-slate-200 focus:border-[#02428D]"
                      }`}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{fieldErrors.email}</p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-bold text-[#0A1E3A] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <svg
                      className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (fieldErrors.password)
                          setFieldErrors((p) => ({ ...p, password: undefined }));
                      }}
                      placeholder="Enter your password"
                      aria-invalid={Boolean(fieldErrors.password)}
                      className={`w-full pl-11 pr-12 py-3 text-sm rounded-2xl bg-[#F8FAFC] border text-[#0A1E3A] placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all ${
                        fieldErrors.password
                          ? "border-red-400 focus:border-red-500"
                          : "border-slate-200 focus:border-[#02428D]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#02428D] transition-colors cursor-pointer"
                    >
                      {showPassword ? (
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                          />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {fieldErrors.password}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-[#02428D] focus:ring-[#02428D] cursor-pointer"
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setForgotNotice((prev) => !prev)}
                    className="text-xs font-bold text-[#02428D] hover:text-[#BC2087] transition-colors cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Prominent Sign In Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 py-3.5 px-6 rounded-full text-sm font-bold text-white shadow-md hover:shadow-lg hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{
                    background: "linear-gradient(135deg, #02428D 0%, #BC2087 100%)",
                  }}
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="w-4 h-4 animate-spin text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Subtle Footer Note */}
          <div className="pt-8 mt-8 border-t border-slate-100 text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
            <span>© {new Date().getFullYear()} University of Asia Pacific</span>
            <span>Restricted to authorized personnel</span>
          </div>
        </div>
      </div>
    </div>
  );
}
