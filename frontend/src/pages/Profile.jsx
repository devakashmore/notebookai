// import { useAuth } from "../context/AuthContext"

// function Profile() {
//     const { user, logout } = useAuth();

//     const handleLogout = async () => {

//         await logout();

//     }
//     return (
//         <div>
//             <h1>Profile</h1>
//             <p>Name: {user?.name}</p>
//             <p>Email: {user?.email}</p>
//             <button onClick={handleLogout}>
//                 Logout
//             </button>
//         </div>
//     )
// }

// export default Profile


import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

function Profile() {
    const { user, logout } = useAuth();

    const handleLogout = async () => {

        await logout();

    }
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080c16] px-4 py-12 sm:px-6 lg:px-8">

            {/* Background effects */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]" />
                <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]" />
            </div>

            {/* Profile Card */}
            <div className="relative z-10 w-full max-w-lg rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-10">

                {/* Header */}
                <div className="mb-8 text-center">

                    <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 p-[2px] shadow-xl shadow-violet-500/20">
                        <div className="flex h-full w-full items-center justify-center rounded-full bg-[#111827] text-3xl font-bold text-white">
                            {user?.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                    </div>

                    <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                        Profile
                    </h1>

                    <p className="mt-2 text-sm text-gray-400">
                        Manage your personal account information.
                    </p>

                </div>

                {/* User Information */}
                <div className="space-y-5">

                    <div className="rounded-2xl border border-white/10 bg-[#080c16]/70 p-5 transition-all duration-200 hover:border-violet-500/30">

                        <div className="mb-2 flex items-center gap-2">
                            <span className="text-lg">👤</span>
                            <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                                Full Name
                            </span>
                        </div>

                        <p className="break-words text-base font-semibold text-white sm:text-lg">
                            {user?.name}
                        </p>

                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#080c16]/70 p-5 transition-all duration-200 hover:border-cyan-500/30">

                        <div className="mb-2 flex items-center gap-2">
                            <span className="text-lg">✉️</span>
                            <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                                Email Address
                            </span>
                        </div>

                        <p className="break-all text-base font-semibold text-white sm:text-lg">
                            {user?.email}
                        </p>

                    </div>

                </div>

                {/* Account Status */}
                {/* <div className="mt-6 flex items-center justify-between rounded-xl border border-emerald-500/10 bg-emerald-500/[0.06] px-4 py-3">

                    <span className="text-sm font-medium text-gray-300">
                        Account Status
                    </span>

                    <span className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                        Active
                    </span>

                </div> */}

                {/* home page navigation */}
                 <Link to="/">
                 <button
                   
                    className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/10 px-5 py-4 text-sm font-bold text-yellow-400 transition-all duration-300 hover:border-yellow-500/40 hover:bg-yellow-500/20 hover:text-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-500/40"
                >
                    Home Page
                </button>
                </Link>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm font-bold text-red-400 transition-all duration-300 hover:border-red-500/40 hover:bg-red-500/20 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-500/40"
                >
                    <span>↪</span>
                    Logout from account
                </button>

                {/* Footer */}
                <p className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-gray-600">
                    NOTE-BOOK · Personal Account
                </p>

            </div>

        </div>
    )
}

export default Profile
