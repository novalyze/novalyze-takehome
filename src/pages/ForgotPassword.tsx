import React from "react";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();

  const handleSendResetLink = () => {
    // Add logic to send reset link
    navigate("/login");
  };

  return (
    <>
      <div className="flex h-screen items-center justify-center" style={{ background: 'linear-gradient(to bottom, rgba(132, 50, 212, 0.1), rgba(132, 50, 212, 0))' }}>
        <div className="max-w-md rounded-xl bg-white p-6 shadow-md">
          <h2 className="text-2xl font-bold text-gray-900">Reset Password</h2>
          <p className="mt-2 text-sm text-gray-600">
            Enter your email address and we'll send you a link to reset your password.
          </p>
          <form className="mt-4">
          <div className="mb-4">
              <input
                type="email"
                className="w-full rounded-md border border-gray-300 p-2 bg-gray-100 text-gray-900"
                placeholder="Enter your email"
              />
            </div>
            <button onClick={handleSendResetLink} className="w-full rounded-md bg-primary p-2 text-white hover:bg-primary-dark">
              Send Reset Link
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;