// import React, { useState } from 'react';
// import { registerUser } from '../../helper/Helper';

// export default function Signup() {
//     const [form, setForm] = useState({ username: '', email: '', password: '' });
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');

//     const handleChange = (e) => {
//         setForm({ ...form, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError('');
//         setSuccess('');
//         console.log('Signup data:', form);

//         try {
//             const data = await registerUser(form);
//             setSuccess('Signup successful! You can now log in.');
//             setForm({ username: '', email: '', password: '' });
//         } catch (err) {
//             setError(err.response?.data?.message || err.message || 'Signup failed');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="flex items-center justify-center min-h-screen bg-gray-100">
//             <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
//                 <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>

//                 {error && <p className="mb-4 text-red-600">{error}</p>}
//                 {success && <p className="mb-4 text-green-600">{success}</p>}

//                 <div className="mb-4">
//                     <label className="block mb-1">Username</label>
//                     <input
//                         name="username"
//                         type="text"
//                         value={form.username}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-2 border rounded-md"
//                     />
//                 </div>
//                 <div className="mb-4">
//                     <label className="block mb-1">Email</label>
//                     <input
//                         name="email"
//                         type="email"
//                         value={form.email}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-2 border rounded-md"
//                     />
//                 </div>
//                 <div className="mb-6">
//                     <label className="block mb-1">Password</label>
//                     <input
//                         name="password"
//                         type="password"
//                         value={form.password}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-2 border rounded-md"
//                     />
//                 </div>

//                 <button
//                     type="submit"
//                     disabled={loading}
//                     className={`w-full py-2 rounded text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
//                         }`}
//                 >
//                     {loading ? 'Signing Up...' : 'Sign Up'}
//                 </button>
//             </form>
//         </div>
//     );
// }




import React, { useState } from 'react';
import { registerUser } from '../../helper/Helper';
import { Link } from 'react-router-dom';
import { ROUTES } from "../../config/routes"

export default function Signup() {
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');
        console.log('Signup data:', form);

        try {
            const data = await registerUser(form);
            setSuccess('Signup successful! You can now log in.');
            setForm({ username: '', email: '', password: '' });
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-xl shadow-lg max-w-md w-full">
                <h2 className="text-3xl font-extrabold mb-8 text-center text-red-700">Sign Up</h2>

                {error && (
                    <p className="mb-6 text-center text-red-600 bg-red-100 border border-red-300 rounded py-2 px-4">
                        {error}
                    </p>
                )}
                {success && (
                    <p className="mb-6 text-center text-green-700 bg-green-100 border border-green-300 rounded py-2 px-4">
                        {success}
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
                        placeholder="Choose a username"
                        className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

                <div className="mb-6">
                    <label className="block mb-2 font-medium text-gray-700">Email</label>
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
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
                        placeholder="Create a strong password"
                        className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-3 rounded-lg text-white cursor-pointer font-semibold shadow-md transition ${loading
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-red-600 hover:bg-red-700'
                        }`}
                >
                    {loading ? 'Signing Up...' : 'Sign Up'}
                </button>

                <div className="mt-8 flex items-center">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-4 text-gray-500 font-medium">OR</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>

                <p className="mt-6 text-center text-gray-600">
                    Already have an account?{' '}
                    <Link to={ROUTES.LOGIN} className="text-red-600 font-semibold hover:underline">
                        Log in here
                    </Link>
                </p>
            </form>
        </div>
    );
}
