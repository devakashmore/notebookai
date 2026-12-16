

import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useState } from "react"

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError("");

            await login(formData);

            navigate("/")

        } catch (error) {
            setError(
                error.response?.data?.message || "LOGIN FAILED"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080c16] px-4 py-10 sm:px-6 lg:px-8">

                {/* background effect */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]" />
                    <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]" />
                </div>

                <div className="relative z-10 mb-8 w-full max-w-md text-center">

                    <div className="mx-auto mb-6 flex h-16 w-36 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-xl shadow-violet-500/20 sm:h-20 sm:w-56 lg:h-20 lg:w-56 xl:h-20 xl:w-56 md:h-20 md:w-56">
                        <span className="text-xl font-extrabold tracking-wide text-white sm:text-2xl">
                            NOTE-BOOK AI
                        </span>
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Welcome back
                    </h1>

                    <p className="mt-3 text-sm text-gray-400 sm:text-base">
                        Sign in to continue to your Notes account.
                    </p>
                </div>


                <form onSubmit={handleSubmit} className="relative z-10 w-full max-w-md space-y-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">

                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-semibold text-gray-300"
                        >
                            Email address
                        </label>

                        <input
                            type="email"
                            placeholder="user@mail.com"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full rounded-xl border border-white/10 bg-[#080c16]/80 px-4 py-3.5 text-sm text-white outline-none transition-all duration-200 placeholder:text-gray-600 hover:border-white/20 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"

                        />
                    </div>

                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label
                                htmlFor="password"
                                className="text-sm font-semibold text-gray-300"
                            >
                                Password
                            </label>
                        </div>

                        <div className="">
                            <input
                                type="password"
                                placeholder="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-white/10 bg-[#080c16]/80 px-4 py-3.5 pr-20 text-sm text-white outline-none transition-all duration-200 placeholder:text-gray-600 hover:border-white/20 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"

                            />


                        </div>
                        <div className="flex justify-center">
                            <button disabled={loading}
                                className=" text-center  mt-5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-md font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-200 hover:from-violet-500 hover:to-indigo-500 hover:shadow-violet-500/30 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"

                            >
                                {loading ? "Logging in" : "Login"}
                            </button>
                        </div>
                    </div>

                    {error && <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-400">{error}</p>}

                </form>

                <p className="relative z-10 mt-7 text-center text-sm text-gray-400">
                    Don't have an account?
                    <Link to="/register" className="ml-1.5 font-semibold text-violet-400 transition-colors duration-200 hover:text-violet-300">
                        Register here?
                    </Link>
                </p>

            </div>
        </>
    )
}

export default Login
