import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import {
    changeUserPassword,
    clearPasswordStatus,
} from '../redux/passwordSlice';
import { Link, useNavigate } from 'react-router-dom';

const ChangePassword: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const authUser = useSelector((state: RootState) => state.auth.user);
    const passwordState = useSelector((state: RootState) => state.password);

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [formError, setFormError] = useState('');

    useEffect(() => {
        return () => {
            dispatch(clearPasswordStatus());
        };
    }, [dispatch]);

    if (!authUser) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-lg text-red-600">Please log in to change your password.</p> &nbsp;
                <Link to="/login" className="text-complimentary hover:underline">
                    Login?
                </Link>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError('');
        dispatch(clearPasswordStatus());

        if (newPassword !== confirmPassword) {
            setFormError('New passwords do not match.');
            return;
        }

        if (newPassword.length < 6) {
            setFormError('Password must be at least 6 characters long.');
            return;
        }
        console.log('work')
        dispatch(
            changeUserPassword({
                email: authUser.email,
                currentPassword,
                newPassword,
            })
        );

        alert('Password changes successfully!');
        navigate('/');
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-[var(--color-gray-background-light)] px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-md shadow-md">
                <h2 className="text-xl font-bold text-center text-[var(--color-primary)] mb-6">
                    Change Password
                </h2>

                {formError && <div className="text-red-600 mb-4">{formError}</div>}
                {passwordState.error && (
                    <div className="text-red-600 mb-4">{passwordState.error}</div>
                )}
                {passwordState.success && (
                    <div className="text-green-600 mb-4">{passwordState.success}</div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Current Password</label>
                        <input
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className="w-full border px-3 py-2 rounded-md text-sm"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">New Password</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full border px-3 py-2 rounded-md text-sm"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Confirm New Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full border px-3 py-2 rounded-md text-sm"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={passwordState.loading}
                        className="w-full bg-[var(--color-primary)] hover:bg-opacity-90 text-white py-2 px-4 rounded-md"
                    >
                        {passwordState.loading ? 'Changing...' : 'Change Password'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChangePassword;
