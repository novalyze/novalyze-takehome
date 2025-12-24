import { useState } from "react";
import React from "react";
import Header from "../components/Header";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ForgetPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    // Call API to send reset password link
    console.log("Reset password link sent to:", email);
    alert("If this email exists, a reset link has been sent!");
    setEmail("");
  };

  return (
    <>
      <Header />

      <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-gray-background-dark px-4">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg rounded-xl bg-white p-6 sm:p-8 shadow-md">
          <h2 className="text-2xl sm:text-3xl font-bold text-center">
            Forget Password
          </h2>
          <p className="mt-2 text-center text-sm text-gray-500">
            Enter your email to reset your password
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Email */}
            <div>
              <label className="text-sm text-gray-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border p-2 text-sm focus:ring-2 focus:ring-primary"
                placeholder="Enter your email"
              />
              {error && <p className="text-xs text-red-500">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-primary py-2 text-white text-sm sm:text-base hover:opacity-90"
            >
              Send Reset Link
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-600">
            Remember your password?{" "}
            <a href="/login" className="text-primary hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default ForgetPassword;
