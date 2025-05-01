import React, { useState } from "react";
import Header from "../components/Header";

const Login: React.FC = () => {
  const [errors, setErrors] = useState({ email: '', password: '' });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();
    const newErrors = { email: '', password: '' };

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);

    if (!newErrors.email && !newErrors.password) {
      console.log({ email, password });
    }
  };
  
  return (
    <>
    <Header />
    <div className="flex h-screen items-center justify-center bg-gray-background-dark">
      <div className="w-md p-6 bg-gray-400 ">
        <h2 className="text-4xl text-center font-light text-black">Login</h2>
        <form className="mt-4" onSubmit={handleSubmit} noValidate>
      <div className="mb-4">
        <label className="block py-3 text-black" htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          className={`border w-full px-4 py-2.5 focus:border-2 focus:outline-none ${
            errors.email ? 'border-red-800' : 'focus:border-black'
          }`}
          placeholder="Enter your email"
        />
        {errors.email && <p className="text-red-800 text-sm mt-1">{errors.email}</p>}
      </div>

      <div className="mb-4">
        <label className="block py-3 text-black" htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          className={`border w-full px-4 py-2.5 focus:border-2 focus:outline-none ${
            errors.password ? 'border-red-800' : 'focus:border-black'
          }`}
          placeholder="Enter your password"
        />
        {errors.password && <p className="text-red-800 text-sm mt-1">{errors.password}</p>}

        <button
          type="button"
          className="mt-2 relative text-gray-700 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-gray-800 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        className="w-full my-3 bg-gray-900 p-2 text-gray-400 hover:bg-black"
      >
        Login
      </button>
    </form>
      </div>
    </div>
    </>
  );
};

export default Login;
