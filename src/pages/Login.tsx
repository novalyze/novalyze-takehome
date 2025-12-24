import { useState } from "react";
import React from "react";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  // Regex patterns
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!passwordRegex.test(password)) {
      newErrors.password =
        "Password must be at least 8 characters, include 1 uppercase letter, 1 number, and 1 special character";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      console.log("Login successful", { email, password });
      navigate("/");
    }
  };

  return (
    <>
      <Header />
      <div className="flex h-screen items-center justify-center bg-gray-background-dark">
        <div className="max-w-md w-1/2 rounded-xl bg-white p-10 shadow-md">
          <h2 className="text-3xl font-bold text-gray-900 text-center">
            Login
          </h2>

          {/* Email / Password Form */}
          <form className="mt-6" onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-2"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-2"
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password}</p>
              )}
            </div>

            <button
              className="w-full rounded-md bg-primary p-2 text-white cursor-pointer"
              type="submit"
            >
              Login
            </button>
            <div className="mt-4 flex justify-between text-sm">
              <button
                type="button"
                className="text-primary hover:underline cursor-pointer"
                onClick={() => navigate("/forget-password")}
              >
                Forgot / Change Password?
              </button>

              <button
                type="button"
                className="text-primary hover:underline cursor-pointer"
                onClick={() => navigate("/register")}
              >
                Create new user
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-300" />
            <span className="mx-4 text-sm text-gray-500">Or continue with</span>
            <div className="flex-1 border-t border-gray-300" />
          </div>

          {/* SSO Buttons (UI Only) */}
          <div className="space-y-3">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-md border border-gray-300 p-2 hover:bg-gray-50"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="h-5 w-5"
              />
              <span className="text-sm font-medium">Continue with Google</span>
            </button>

            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-md border border-gray-300 p-2 hover:bg-gray-50"
            >
              <img
                src="https://www.svgrepo.com/show/452062/microsoft.svg"
                alt="Microsoft"
                className="h-5 w-5"
              />
              <span className="text-sm font-medium">
                Continue with Microsoft
              </span>
            </button>

            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-md border border-gray-300 p-2 hover:bg-gray-50"
            >
              <img
                src="https://www.svgrepo.com/show/475654/github-color.svg"
                alt="GitHub"
                className="h-5 w-5"
              />
              <span className="text-sm font-medium">Continue with GitHub</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
