import Header from "../components/Header";
import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/authSlice';
import { RootState, AppDispatch } from '../redux/store';
import { Link, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = await dispatch(loginUser(formData));
    if (loginUser.fulfilled.match(result)) {
      navigate('/dashboard');
    }
  };

  const handleSSOLogin = async () => {
    const ssoUser = {
      email: 'user12@gmail.com',
      password: 'pass12!', 
    };

    const result = await dispatch(loginUser(ssoUser));
    if (loginUser.fulfilled.match(result)) {
      navigate('/');
    }
  };

  return (
    <>
      <Header />
      <div className="flex h-screen items-center justify-center bg-background-light bg-dark px-4">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl space-y-6">
          <h2 className="text-3xl font-bold text-primary text-center">Login</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter your email"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter your password"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark transition text-white p-2 rounded-md"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
            {error && <p className="text-xs text-red-500 text-center">{error}</p>}
          </form>

          <div className="text-center text-sm text-gray-500">or</div>

          <button
            onClick={handleSSOLogin}
            className="w-full border border-complimentary text-complimentary hover:bg-complimentary hover:text-white transition p-2 rounded-md"
          >
            Login via SSO
          </button>

          <div className="flex justify-between mt-4 text-sm">
            <Link to="/forgot-password" className="text-complimentary hover:underline">
              Forgot Password?
            </Link>
            <Link to="/signup" className="text-complimentary hover:underline">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
