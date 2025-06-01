import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import PageWrapper from "../components/PageWrapper";
import GoogleLogo from "../img/google.svg";
import GithubLogo from "../img/github.svg";

const Login: React.FC = () => {
  const [email, setEmail]= useState<string>("");
  const [pass,  setPass]= useState<string>("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !pass.trim()) {
      alert("Please enter both email and password.");         
      return;
    }

    alert("Logged in successfully.");
  };

  return (
    <PageWrapper>
      <Header />

      <div className="h-[calc(100vh-4.6rem)] flex items-center justify-center bg-gradient-to-tr from-blue-100 to-purple-200 overflow-hidden">
        <div className="w-full max-w-md rounded-2xl bg-white/70 backdrop-blur-md p-8 shadow-xl border border-white/30">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
            Welcome Back
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-3 focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Password
              </label>
              <input
                type="password"
                value={pass}
                onChange={e => setPass(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-3 focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-blue-700 text-white font-semibold p-3 rounded-md transition"
            >
              Login
            </button>

            <div className="text-center text-sm text-gray-600 mt-4 space-x-1">
              <button
                type="button"
                className="underline hover:text-primary transition"
                onClick={() => navigate("/forgot-password")}
              >
                Forgot password?
              </button>
              <span>·</span>
              <button
                type="button"
                className="underline hover:text-primary transition"
                onClick={() => navigate("/create-user")}
              >
                Create new account
              </button>
            </div>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                className="flex-1 flex items-center justify-center border border-gray-300 rounded-md p-2 hover:bg-gray-100 transition"
              >
                <img src={GoogleLogo} alt="Google" className="w-5 h-5 mr-2" />
                Google
              </button>
              <button
                type="button"
                className="flex-1 flex items-center justify-center border border-gray-300 rounded-md p-2 hover:bg-gray-100 transition"
              >
                <img src={GithubLogo} alt="GitHub" className="w-5 h-5 mr-2" />
                GitHub
              </button>
            </div>
          </form>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Login;
