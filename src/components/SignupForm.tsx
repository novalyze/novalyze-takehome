import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  setName,
  setEmail,
  setPassword,
  setConfirm,
  setError,
  setSuccess,
  setLoading,
  reset,
} from "../store/signupSlice";

const SignupForm: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { name, email, password, confirm, error, success, loading } = useAppSelector((state) => state.signup);

  const validate = () => {
    if (!name) {
      dispatch(setError("name is required"));
      return false;
    }
    if (!email) {
      dispatch(setError("Email is required"));
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      dispatch(setError("Please enter a valid email"));
      return false;
    }
    if (!password) {
      dispatch(setError("Password is required"));
      return false;
    }
    if (password.length < 8) {
      dispatch(setError("pass must be at least 8 characters"));
      return false;
    }
    if (password !== confirm) {
      dispatch(setError("pass and confirm pass must match"));
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setError(""));
    dispatch(setSuccess(""));
    if (!validate()) return;
    dispatch(setLoading(true));
    setTimeout(() => {
      dispatch(setLoading(false));
      dispatch(setSuccess("User created successfully"));
      dispatch(reset());
      navigate(-1);
    }, 1000);
  };

  return (
    <div className="w-full max-w-md bg-white p-6 rounded shadow">
      <h2 className="text-lg font-semibold">Create a new user</h2>
      <form onSubmit={handleSubmit} className="mt-4">
        <label htmlFor="name" className="block text-sm">
          Full name
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => dispatch(setName(e.target.value))}
          className="w-full border p-2 mb-3"
          placeholder="Harsh Bhardwaj"
        />
        <label htmlFor="email" className="block text-sm">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => dispatch(setEmail(e.target.value))}
          className="w-full border p-2 mb-3"
          placeholder="hb@ab.com"
        />
        <label htmlFor="password" className="block text-sm">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => dispatch(setPassword(e.target.value))}
          className="w-full border p-2 mb-3"
          placeholder="At least 8 characters"
        />
        <label htmlFor="confirm" className="block text-sm">
          Confirm password
        </label>
        <input
          id="confirm"
          type="password"
          value={confirm}
          onChange={(e) => dispatch(setConfirm(e.target.value))}
          className="w-full border p-2 mb-3"
          placeholder="Repeat password"
        />
        {error && <div className="mb-3 text-sm text-red-700">{error}</div>}
        {success && (
          <div className="mb-3 text-sm text-green-700">{success}</div>
        )}
        <div className="flex gap-3">
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-white"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create user"}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 border"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignupForm;
