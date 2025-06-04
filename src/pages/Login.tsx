import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your login logic here
    // For now, let's just navigate to the home page
    navigate("/");
  };

  return (
    <>
      <div className="flex h-screen items-center justify-center" style={{ background: 'linear-gradient(to bottom, rgba(132, 50, 212, 0.1), rgba(132, 50, 212, 0))' }}>
        <div className="max-w-md w-full rounded-xl bg-white p-6 shadow-md">
          <h2 className="text-2xl font-bold text-black text-center mb-8">Log into your account</h2>
          <form className="mt-4" onSubmit={handleLogin}>
            <div className="mb-4">
              <input
                type="email"
                className="w-full rounded-md border border-gray-300 p-2 bg-gray-100 text-gray-900"
                placeholder="Email"
              />
            </div>
            <div className="mb-4">
              <input
                type="password"
                className="w-full rounded-md border border-gray-300 p-2 bg-gray-100 text-gray-900"
                placeholder="Password"
              />
            </div>
            <button type="submit" className="w-full rounded-md bg-primary p-2 text-white hover:bg-primary-dark mb-4">
              Login
            </button>

            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">Or</span>
              </div>
            </div>

            <button className="w-full rounded-md bg-white p-3 text-black font-semibold hover:bg-gray-200 mb-4">
              <div className="flex items-center justify-center">
                <span className="text-xl mr-2">X</span> Login with X
              </div>
            </button>

            <button className="w-full rounded-md bg-gray-800 p-3 text-white font-semibold hover:bg-gray-700 mb-4">
              <div className="flex items-center justify-center">
                <img
                  className="h-5 w-5 mr-2"
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google logo"
                />
                Login with Google
              </div>
            </button>

            {/* <button className="w-full rounded-md bg-gray-800 p-3 text-white font-semibold hover:bg-gray-700 mb-4">
              <div className="flex items-center justify-center">
                <img
                  className="h-5 w-5 mr-2"
                  src="https://www.svgrepo.com/show/448234/microsoft.svg"
                  alt="Microsoft logo"
                />
                Login with Apple
              </div>
            </button> */}
          </form>

          <div className="mt-8 text-center text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary hover:text-primary-dark">
              Sign up
            </Link>
          </div>
          <div className="mt-2 text-center text-sm">
            <Link to="/forgot-password" className="text-primary hover:text-primary-dark">
              Forgot Password?
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
