import React, { useState } from "react";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    if (!email) {
      setError("reqired field");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("enter valid email");
      return false;
    }
    if (!password) {
      setError("pass is required");
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (password === "password") {
        alert("you are logged in");
        navigate("/");
      } else {
        setError("invalid email or pass");
      }
    }, 1500);
  };

  const handleSSO = (provider: string) => {
    alert(`logged in with ${provider} acc`);
  };

  return (
    <>
      <Header />
      <div className="flex h-screen items-center justify-center bg-gray-background-dark">
        <div className="max-w-md rounded-xl bg-white p-6 shadow-md">
          <h2 className="text-2xl font-bold text-gray-900">Login</h2>

          <form
            className="mt-4"
            onSubmit={handleSubmit}
            aria-label="Login form"
          >
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-2"
                placeholder="email : hd@xy.com"
                aria-required="true"
              />
            </div>

            <div className="mb-2">
              <label htmlFor="password" className="block text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-2"
                placeholder="password"
                aria-required="true"
              />
            </div>

            {error && (
              <div className="mb-4 rounded-sm bg-red-100 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-md bg-primary p-2 text-white"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <div className="my-4 flex items-center">
            <hr className="flex-grow border-gray-200" />
            <span className="mx-3 text-sm text-gray-500">or</span>
            <hr className="flex-grow border-gray-200" />
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => handleSSO("Google")}
              className="w-full rounded-md border border-gray-300 p-2"
              aria-label="Sign in with Google"
            >
              Continue with Google
            </button>
            <button
              type="button"
              onClick={() => handleSSO("Microsoft")}
              className="w-full rounded-md border border-gray-300 p-2"
              aria-label="Sign in with Microsoft"
            >
              Continue with Microsoft
            </button>
          </div>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="text-sm text-primary hover:underline"
            >
              Create a new user
            </button>
            <div className="mt-3 text-center">
              <button
                type="button"
                onClick={() => navigate("/change-password")}
                className="text-sm text-primary hover:underline"
              >
                Change password
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
