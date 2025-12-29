import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlusIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const CreateUser: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      email: '',
      role: 'User',
      department: '',
      password: '',
      confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // Simulate creation
      setTimeout(() => {
          navigate('/login');
      }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <button 
        onClick={() => navigate('/login')}
        className="flex items-center text-sm text-gray-500 hover:text-primary mb-6 transition-colors"
      >
        <ArrowLeftIcon className="w-4 h-4 mr-1" />
        Back to Login
      </button>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row glass-panel animate-fade-in">
         {/* Left Side - Visual */}
         <div className="md:w-1/3 bg-gradient-to-br from-primary to-secondary p-8 flex flex-col justify-between text-white relative overflow-hidden">
             <div className="relative z-10">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6">
                    <UserPlusIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Join Us</h2>
                <p className="opacity-80 text-sm">Create an account to access premium features and documentation.</p>
             </div>
             
             {/* Abstract circles */}
             <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
             <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>

             <div className="relative z-10 text-xs opacity-70">
                 Designed with precision.
             </div>
         </div>

         {/* Right Side - Form */}
         <div className="md:w-2/3 p-8 md:p-12">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Account Information</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">First Name</label>
                        <input type="text" name="firstName" required onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="John" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Last Name</label>
                        <input type="text" name="lastName" required onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="Doe" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Work Email</label>
                    <input type="email" name="email" required onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="john@company.com" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Department</label>
                        <select name="department" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all">
                            <option>Engineering</option>
                            <option>Product</option>
                            <option>Design</option>
                            <option>Marketing</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Role</label>
                        <select name="role" onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all">
                            <option>User</option>
                            <option>Admin</option>
                            <option>Viewer</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
                        <input type="password" name="password" required onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="••••••••" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Confirm Password</label>
                        <input type="password" name="confirmPassword" required onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all" placeholder="••••••••" />
                    </div>
                </div>

                <div className="pt-4">
                    <button type="submit" className="w-full py-3.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2">
                        Create Account
                    </button>
                    <p className="text-xs text-center text-gray-400 mt-4">
                        By creating an account, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </form>
         </div>
      </div>
    </div>
  );
};

export default CreateUser;
