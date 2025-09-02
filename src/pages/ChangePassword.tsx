import React, { useState } from 'react';
import PageShell from '../components/PageShell';
import { useNavigate } from 'react-router-dom';

const ChangePassword: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [message, setMessage] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((f: typeof form) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.next !== form.confirm) {
      setMessage('Passwords do not match');
      return;
    }
    setMessage('Password changed! Redirecting...');
    setTimeout(() => navigate('/login'), 1200);
  }

  return (
  <PageShell className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-xl bg-white dark:bg-neutral-800 p-8 shadow-lg ring-1 ring-black/5 dark:ring-white/10">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Change Password</h1>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">Current Password</label>
              <input type="password" name="current" value={form.current} onChange={handleChange} className="w-full rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">New Password</label>
              <input type="password" name="next" value={form.next} onChange={handleChange} className="w-full rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">Confirm Password</label>
              <input type="password" name="confirm" value={form.confirm} onChange={handleChange} className="w-full rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30" />
            </div>
            <button type="submit" className="w-full rounded-md bg-primary text-black dark:text-white border-1 py-2 text-sm font-semibold hover:brightness-110">Update Password</button>
            {message && <p className={`text-sm ${message.includes('changed') ? 'text-green-600' : 'text-red-600'}`}>{message}</p>}
          </form>
    </div>
  </PageShell>
  );
};

export default ChangePassword;
