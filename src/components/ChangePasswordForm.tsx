import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ChangePasswordForm: React.FC = () => {
  const navigate = useNavigate();
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!currentPass) {
      setError("this field is required");
      return false;
    }
    if (!newPass) {
      setError("this field is required");
      return false;
    }
    if (newPass.length < 8) {
      setError("lenght must be atlease 8 char");
      return false;
    }
    if (newPass !== confirmPass) {
      setError("new pass and confirm pass do not match");
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess("pass changed successfully");
      setTimeout(() => navigate("/login"), 1000);
    }, 1000);
  };

  return (
    <div className="w-full max-w-md bg-white p-6">
      <h2 className="text-2xl font-bold">Change password</h2>
      <form
        className="mt-4"
        onSubmit={handleSubmit}
        aria-label="Change password form"
      >
        <label htmlFor="current" className="block text-sm">
          Current password
        </label>
        <input
          id="current"
          type="password"
          value={currentPass}
          onChange={(e) => setCurrentPass(e.target.value)}
          className="w-full border p-2 mb-3"
          placeholder="Current password"
        />
        <label htmlFor="new" className="block text-sm">
          New password
        </label>
        <input
          id="new"
          type="password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
          className="w-full border p-2 mb-3"
          placeholder="New password (atleast 8 chr)"
        />
        <label htmlFor="confirm" className="block text-sm">
          Confirm new password
        </label>
        <input
          id="confirm"
          type="password"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
          className="w-full border p-2 mb-3"
          placeholder="Confirm new password"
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
            {loading ? "Changing..." : "Change password"}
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

export default ChangePasswordForm;
