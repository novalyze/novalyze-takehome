import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const SignUp: React.FC = () => {
  return (
    <>
      <Header />
      <div className="flex h-screen items-center justify-center" style={{ background: 'linear-gradient(to bottom, rgba(132, 50, 212, 0.1), rgba(132, 50, 212, 0))' }}>
        <div className="max-w-md w-full rounded-xl bg-white p-6 shadow-md">
          <h2 className="text-2xl font-bold text-black text-center mb-8">Create your account</h2>
          <form className="mt-4">
            <div className="mb-4">
              <input
                type="email"
                className="w-full rounded-md border border-gray-300 p-2 bg-gray-100 text-gray-900"
                placeholder="Enter your email"
              />
            </div>
            <div className="mb-4">
              <input
                type="password"
                className="w-full rounded-md border border-gray-300 p-2 bg-gray-100 text-gray-900"
                placeholder="Create a password"
              />
            </div>
            <div className="mb-4">
              <input
                type="password"
                className="w-full rounded-md border border-gray-300 p-2 bg-gray-100 text-gray-900"
                placeholder="Confirm your password"
              />
            </div>
            <button type="submit" className="w-full rounded-md bg-primary p-2 text-white hover:bg-primary-dark mb-4">
              Create Account
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:text-primary-dark">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;