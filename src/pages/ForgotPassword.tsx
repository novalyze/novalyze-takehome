import React from "react";
import Header from "../components/Header";

const ForgotPassword: React.FC = () => {
  return (
    <>
      <Header />
      <div className="flex h-screen items-center justify-center bg-gray-background-dark">
        <div className="max-w-md rounded-xl bg-white p-6 shadow-md">
          <h2 className="text-2xl font-bold text-gray-900">Reset Password</h2>
          <p className="mt-2 text-sm text-gray-600">
            Enter your email address and we'll send you a link to reset your password.
          </p>
          <form className="mt-4">
            <div className="mb-4">
              <label className="block text-gray-700">Email</label>
              <input
                type="email"
                className="w-full rounded-md border border-gray-300 p-2"
                placeholder="Enter your email"
              />
            </div>
            <button className="w-full rounded-md bg-primary p-2 text-white hover:bg-primary-dark">
              Send Reset Link
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;