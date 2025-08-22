import React, { useState } from 'react';
import { loginUser } from '../../helper/Helper';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from "react-toastify"
import { useAuth } from '../../context/AuthContext';

// Routes
import { ROUTES } from "../../config/routes"

export default function Login() {
    const [form, setForm] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        console.log('Login data:', form);

        try {
            const data = await loginUser(form);
            login(data.token, data.user);
            navigate(ROUTES.DASHBOARD);
            toast.success('Login successful!');
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-xl shadow-lg max-w-md w-full">
                <h2 className="text-3xl font-extrabold mb-8 text-center text-red-700">Login</h2>

                {error && (
                    <p className="mb-6 text-center text-red-600 bg-red-100 border border-red-300 rounded py-2 px-4">
                        {error}
                    </p>
                )}

                <div className="mb-6">
                    <label className="block mb-2 font-medium text-gray-700">Username</label>
                    <input
                        name="username"
                        type="text"
                        value={form.username}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        placeholder="Enter your username"
                    />
                </div>

                <div className="mb-8">
                    <label className="block mb-2 font-medium text-gray-700">Password</label>
                    <input
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        placeholder="Enter your password"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-3 rounded-lg text-white font-semibold cursor-pointer shadow-md transition ${loading
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-red-600 hover:bg-red-700'
                        }`}
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>

                <div className="mt-8 flex items-center">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-4 text-gray-500 font-medium">OR</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>

                <p className="mt-6 text-center text-gray-600">
                    Don't have an account?{' '}
                    <Link to={ROUTES.SIGNUP} className="text-red-600 font-semibold hover:underline">
                        Sign up here
                    </Link>
                </p>
            </form>
        </div>
    );
}
