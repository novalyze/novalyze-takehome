import type React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  EnvelopeIcon,
  LockClosedIcon,
  UserIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import Header from "../components/Header";
import LoadingSpinner from "../components/LoadingSpinner";
import PageTransition from "../components/PageTransition";
import { useTheme } from "../context/ThemeContext";

const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    company: "",
    role: "",
    agreeToTerms: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const checked =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateStep1 = () => {
    if (!formData.firstName || !formData.lastName || !formData.email) {
      setError("Please fill in all required fields");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }

    return true;
  };

  const validateStep2 = () => {
    if (!formData.password || !formData.confirmPassword) {
      setError("Please fill in all required fields");
      return false;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }

    return true;
  };

  const nextStep = () => {
    setError("");

    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const prevStep = () => {
    setError("");
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.company || !formData.role || !formData.agreeToTerms) {
      setError("Please fill in all required fields and agree to the terms");
      return;
    }

    // Simulate registration process
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // For demo purposes, just navigate to login
      navigate("/login");
    } catch (err) {
      console.error("Registration error:", err);
      setError("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />
      <PageTransition>
        <div
          className={`min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center mt-16 ${
            isDark ? "bg-[#0f1524]" : "bg-gray-50"
          }`}
        >
          <div className="sm:mx-auto sm:w-full sm:max-w-md">
            <h2
              className={`mt-6 text-center text-3xl font-extrabold ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Create your account
            </h2>
            <p
              className={`mt-2 text-center text-sm ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-purple-600 hover:text-purple-500 cursor-pointer"
              >
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
            <div
              className={`py-8 px-4 shadow sm:rounded-lg sm:px-10 ${
                isDark ? "bg-[#1a2235]" : "bg-white"
              }`}
            >
              {/* Progress indicator */}
              <div className="mb-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div
                      className={`flex items-center justify-center h-8 w-8 rounded-full text-white ${
                        step >= 1
                          ? "bg-purple-600"
                          : isDark
                          ? "bg-gray-600"
                          : "bg-gray-300"
                      }`}
                    >
                      1
                    </div>
                    <div
                      className={`ml-2 text-sm font-medium ${
                        step >= 1
                          ? "text-purple-600"
                          : isDark
                          ? "text-gray-400"
                          : "text-gray-500"
                      }`}
                    >
                      Account
                    </div>
                  </div>
                  <div
                    className={`flex-1 h-0.5 mx-4 ${
                      step >= 2
                        ? "bg-purple-600"
                        : isDark
                        ? "bg-gray-600"
                        : "bg-gray-300"
                    }`}
                  ></div>
                  <div className="flex items-center">
                    <div
                      className={`flex items-center justify-center h-8 w-8 rounded-full text-white ${
                        step >= 2
                          ? "bg-purple-600"
                          : isDark
                          ? "bg-gray-600"
                          : "bg-gray-300"
                      }`}
                    >
                      2
                    </div>
                    <div
                      className={`ml-2 text-sm font-medium ${
                        step >= 2
                          ? "text-purple-600"
                          : isDark
                          ? "text-gray-400"
                          : "text-gray-500"
                      }`}
                    >
                      Security
                    </div>
                  </div>
                  <div
                    className={`flex-1 h-0.5 mx-4 ${
                      step >= 3
                        ? "bg-purple-600"
                        : isDark
                        ? "bg-gray-600"
                        : "bg-gray-300"
                    }`}
                  ></div>
                  <div className="flex items-center">
                    <div
                      className={`flex items-center justify-center h-8 w-8 rounded-full text-white ${
                        step >= 3
                          ? "bg-purple-600"
                          : isDark
                          ? "bg-gray-600"
                          : "bg-gray-300"
                      }`}
                    >
                      3
                    </div>
                    <div
                      className={`ml-2 text-sm font-medium ${
                        step >= 3
                          ? "text-purple-600"
                          : isDark
                          ? "text-gray-400"
                          : "text-gray-500"
                      }`}
                    >
                      Profile
                    </div>
                  </div>
                </div>
              </div>

              {error && (
                <div
                  className={`mb-4 rounded-md p-4 text-sm ${
                    isDark
                      ? "bg-red-900/30 border border-red-800 text-red-300"
                      : "bg-red-50 border border-red-200 text-red-800"
                  }`}
                >
                  {error}
                </div>
              )}

              <form
                onSubmit={step === 3 ? handleSubmit : (e) => e.preventDefault()}
              >
                {/* Step 1: Account Information */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="firstName"
                          className={`block text-sm font-medium ${
                            isDark ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          First name
                        </label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <UserIcon
                              className={`h-5 w-5 ${
                                isDark ? "text-gray-400" : "text-gray-500"
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <input
                            id="firstName"
                            name="firstName"
                            type="text"
                            required
                            value={formData.firstName}
                            onChange={handleChange}
                            className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm ${
                              isDark
                                ? "border-gray-600 bg-[#252e40] text-white"
                                : "border-gray-300 bg-white text-gray-900"
                            }`}
                            placeholder="John"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="lastName"
                          className={`block text-sm font-medium ${
                            isDark ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          Last name
                        </label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <UserIcon
                              className={`h-5 w-5 ${
                                isDark ? "text-gray-400" : "text-gray-500"
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <input
                            id="lastName"
                            name="lastName"
                            type="text"
                            required
                            value={formData.lastName}
                            onChange={handleChange}
                            className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm ${
                              isDark
                                ? "border-gray-600 bg-[#252e40] text-white"
                                : "border-gray-300 bg-white text-gray-900"
                            }`}
                            placeholder="Doe"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className={`block text-sm font-medium ${
                          isDark ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        Email address
                      </label>
                      <div className="mt-1 relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <EnvelopeIcon
                            className={`h-5 w-5 ${
                              isDark ? "text-gray-400" : "text-gray-500"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm ${
                            isDark
                              ? "border-gray-600 bg-[#252e40] text-white"
                              : "border-gray-300 bg-white text-gray-900"
                          }`}
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={nextStep}
                        className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 cursor-pointer transition-transform active:scale-95"
                      >
                        Next
                        <ArrowRightIcon className="ml-2 h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Security Information */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="password"
                        className={`block text-sm font-medium ${
                          isDark ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        Password
                      </label>
                      <div className="mt-1 relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <LockClosedIcon
                            className={`h-5 w-5 ${
                              isDark ? "text-gray-400" : "text-gray-500"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <input
                          id="password"
                          name="password"
                          type="password"
                          required
                          value={formData.password}
                          onChange={handleChange}
                          className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm ${
                            isDark
                              ? "border-gray-600 bg-[#252e40] text-white"
                              : "border-gray-300 bg-white text-gray-900"
                          }`}
                          placeholder="••••••••"
                        />
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          isDark ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        Password must be at least 8 characters long
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="confirmPassword"
                        className={`block text-sm font-medium ${
                          isDark ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        Confirm password
                      </label>
                      <div className="mt-1 relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <LockClosedIcon
                            className={`h-5 w-5 ${
                              isDark ? "text-gray-400" : "text-gray-500"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type="password"
                          required
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm ${
                            isDark
                              ? "border-gray-600 bg-[#252e40] text-white"
                              : "border-gray-300 bg-white text-gray-900"
                          }`}
                          placeholder="••••••••"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className={`flex justify-center items-center py-2 px-4 border rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 cursor-pointer transition-transform active:scale-95 ${
                          isDark
                            ? "border-gray-600 bg-[#252e40] text-gray-300 hover:bg-[#2d3748]"
                            : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <ArrowLeftIcon className="mr-2 h-4 w-4" />
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        className="flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 cursor-pointer transition-transform active:scale-95"
                      >
                        Next
                        <ArrowRightIcon className="ml-2 h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Profile Information */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="company"
                        className={`block text-sm font-medium ${
                          isDark ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        Company
                      </label>
                      <div className="mt-1">
                        <input
                          id="company"
                          name="company"
                          type="text"
                          required
                          value={formData.company}
                          onChange={handleChange}
                          className={`block w-full py-2 px-3 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm ${
                            isDark
                              ? "border-gray-600 bg-[#252e40] text-white"
                              : "border-gray-300 bg-white text-gray-900"
                          }`}
                          placeholder="Company name"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="role"
                        className={`block text-sm font-medium ${
                          isDark ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        Role
                      </label>
                      <div className="mt-1">
                        <select
                          id="role"
                          name="role"
                          required
                          value={formData.role}
                          onChange={handleChange}
                          className={`block w-full py-2 px-3 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm cursor-pointer ${
                            isDark
                              ? "border-gray-600 bg-[#252e40] text-white"
                              : "border-gray-300 bg-white text-gray-900"
                          }`}
                        >
                          <option value="">Select your role</option>
                          <option value="developer">Developer</option>
                          <option value="designer">Designer</option>
                          <option value="product_manager">
                            Product Manager
                          </option>
                          <option value="data_scientist">Data Scientist</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <input
                        id="agreeToTerms"
                        name="agreeToTerms"
                        type="checkbox"
                        required
                        checked={formData.agreeToTerms}
                        onChange={handleChange}
                        className={`h-4 w-4 text-purple-600 focus:ring-purple-500 rounded cursor-pointer ${
                          isDark
                            ? "border-gray-600 bg-[#252e40]"
                            : "border-gray-300 bg-white"
                        }`}
                      />
                      <label
                        htmlFor="agreeToTerms"
                        className={`ml-2 block text-sm ${
                          isDark ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        I agree to the{" "}
                        <a
                          href="#"
                          className="text-purple-600 hover:text-purple-500 cursor-pointer"
                        >
                          Terms of Service
                        </a>{" "}
                        and{" "}
                        <a
                          href="#"
                          className="text-purple-600 hover:text-purple-500 cursor-pointer"
                        >
                          Privacy Policy
                        </a>
                      </label>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className={`flex justify-center items-center py-2 px-4 border rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 cursor-pointer transition-transform active:scale-95 ${
                          isDark
                            ? "border-gray-600 bg-[#252e40] text-gray-300 hover:bg-[#2d3748]"
                            : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <ArrowLeftIcon className="mr-2 h-4 w-4" />
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-transform active:scale-95"
                      >
                        {isLoading ? (
                          <LoadingSpinner size="sm" color="white" />
                        ) : (
                          <>
                            Create account
                            <ArrowRightIcon className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
};

export default Register;
