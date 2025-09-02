import React, { useState } from 'react';
import PageShell from '../components/PageShell';
import { useNavigate } from 'react-router-dom';

const CreateUser: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', role: 'viewer', password: '' });
  const [created, setCreated] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((f: typeof form) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // dummy success state
    setCreated(true);
    setTimeout(() => navigate('/login'), 1200);
  }

  return (
  <PageShell className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg rounded-xl bg-white dark:bg-neutral-800 p-8 shadow-lg ring-1 ring-black/5 dark:ring-white/10">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create User</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">Demonstration only – no real backend.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">Full name</label>
              <input name="name" value={form.name} onChange={handleChange} className="w-full rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">Role</label>
                <select name="role" value={form.role} onChange={handleChange} className="w-full rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30">
                  <option value="viewer">Viewer</option>
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">Temp Password</label>
                <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/30" />
              </div>
            </div>
            <button type="submit" className="w-full rounded-md bg-primary py-2 text-sm font-semibold hover:brightness-110 text-black dark:text-white border-1">Create User</button>
            {created && <p className="text-sm text-green-600">User created! Redirecting...</p>}
          </form>
    </div>
  </PageShell>
  );
};

export default CreateUser;
