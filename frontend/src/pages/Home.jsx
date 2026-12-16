
import { Link } from "react-router-dom";
import BlackHole from "../components/BlackHole";

function Home() {


  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#080c16] px-4 py-8 sm:px-6 lg:px-10">

      {/* <BlackHole /> */}

      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]" />
      </div>

      <p className="relative z-10 m-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        Welcome to <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">NOTE-BOOK AI</span>
      </p>

      <div className="relative z-10 mx-4 mt-6 flex w-fit items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-violet-300 sm:text-sm">
        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
        YOUR PERSONAL SPACE FOR IDEAS
      </div>

      <div className="relative z-10 mx-4 mt-10 max-w-3xl sm:mt-14 lg:mt-20">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
          Capture your ideas.
          <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Organize your world.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
          Keep your thoughts, important information, and everyday ideas in one place.
          A simple space designed to help you think clearly and stay organized.
        </p>

        <button className="group mt-9 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-violet-600/20 transition-all duration-300 hover:-translate-y-1 hover:from-violet-500 hover:to-indigo-500 hover:shadow-violet-500/30 sm:text-base">
          <Link to="/profile" className="flex items-center gap-3">
            Explore Profile
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </button>
      </div>

      <div className="relative z-10 mx-4 mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-white/[0.07]">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-2xl">
            ✍️
          </div>
          <h2 className="text-lg font-bold text-white">Capture Ideas</h2>
          <p className="mt-2 text-sm leading-6 text-gray-400">
            Save your thoughts and important information whenever inspiration strikes.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-white/[0.07]">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/15 text-2xl">
            📚
          </div>
          <h2 className="text-lg font-bold text-white">Stay Organized</h2>
          <p className="mt-2 text-sm leading-6 text-gray-400">
            Keep your notes and personal information organized in one convenient place.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:bg-white/[0.07] sm:col-span-2 lg:col-span-1">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 text-2xl">
            🚀
          </div>
          <h2 className="text-lg font-bold text-white">Boost Productivity</h2>
          <p className="mt-2 text-sm leading-6 text-gray-400">
            Focus on what matters and make your everyday workflow more productive.
          </p>
        </div>

      </div>

      <div className="relative z-10 mx-4 mt-auto pt-16 text-center">
        <p className="border-t border-white/10 pt-6 text-xs text-gray-600 sm:text-sm">
          © {new Date().getFullYear()} NOTE-BOOK. Your thoughts, your space.
        </p>
      </div>

    </div>
  )
}

export default Home
