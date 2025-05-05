import type React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  EnvelopeIcon,
  LockClosedIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaMicrosoft } from "react-icons/fa";
import Header from "../components/Header";
import LoadingSpinner from "../components/LoadingSpinner";
import PageTransition from "../components/PageTransition";
import { useTheme } from "../context/ThemeContext";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate form
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    // Simulate login process
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // For demo purposes, just navigate to home
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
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
              Sign in to your account
            </h2>
            <p
              className={`mt-2 text-center text-sm ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Or{" "}
              <Link
                to="/register"
                className="font-medium text-purple-600 hover:text-purple-500"
              >
                create a new account
              </Link>
            </p>
          </div>

          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
            <div
              className={`py-8 px-4 shadow sm:rounded-lg sm:px-10 ${
                isDark ? "bg-[#1a2235]" : "bg-white"
              }`}
            >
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

              <form className="space-y-6" onSubmit={handleSubmit}>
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm ${
                        isDark
                          ? "border-gray-600 bg-[#252e40] text-white"
                          : "border-gray-300 bg-white text-gray-900"
                      }`}
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      className={`h-4 w-4 text-purple-600 focus:ring-purple-500 rounded ${
                        isDark
                          ? "border-gray-600 bg-[#252e40]"
                          : "border-gray-300 bg-white"
                      }`}
                    />
                    <label
                      htmlFor="remember-me"
                      className={`ml-2 block text-sm ${
                        isDark ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Remember me
                    </label>
                  </div>

                  <div className="text-sm">
                    <a
                      href="#"
                      className="font-medium text-purple-600 hover:text-purple-500 cursor-pointer transition-colors"
                    >
                      Forgot your password?
                    </a>
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-transform active:scale-95"
                  >
                    {isLoading ? (
                      <LoadingSpinner size="sm" color="white" />
                    ) : (
                      <>
                        Sign in
                        <ArrowRightIcon className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div
                      className={`w-full border-t ${
                        isDark ? "border-gray-600" : "border-gray-300"
                      }`}
                    />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span
                      className={`px-2 ${
                        isDark
                          ? "bg-[#1a2235] text-gray-400"
                          : "bg-white text-gray-500"
                      }`}
                    >
                      Or continue with
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div>
                    <button
                      className={`w-full inline-flex justify-center py-2 px-4 border rounded-md shadow-sm text-sm font-medium cursor-pointer transition-transform active:scale-95 ${
                        isDark
                          ? "border-gray-600 bg-[#252e40] text-gray-300 hover:bg-[#2d3748]"
                          : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="sr-only">Sign in with Google</span>
                      <FcGoogle className="h-5 w-5" />
                    </button>
                  </div>

                  <div>
                    <button
                      className={`w-full inline-flex justify-center py-2 px-4 border rounded-md shadow-sm text-sm font-medium cursor-pointer transition-transform active:scale-95 ${
                        isDark
                          ? "border-gray-600 bg-[#252e40] text-gray-300 hover:bg-[#2d3748]"
                          : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="sr-only">Sign in with GitHub</span>
                      <FaGithub className="h-5 w-5" />
                    </button>
                  </div>

                  <div>
                    <button
                      className={`w-full inline-flex justify-center py-2 px-4 border rounded-md shadow-sm text-sm font-medium cursor-pointer transition-transform active:scale-95 ${
                        isDark
                          ? "border-gray-600 bg-[#252e40] text-gray-300 hover:bg-[#2d3748]"
                          : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="sr-only">Sign in with Microsoft</span>
                      <FaMicrosoft className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
};

export default Login;
