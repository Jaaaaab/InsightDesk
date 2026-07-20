import {
  FiBell,
  FiSearch,
  FiMoon,
} from "react-icons/fi";

export default function Navbar() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">

      <div>

        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h2>

        <p className="text-slate-500 text-sm">
          Welcome back, Jab 👋
        </p>

      </div>

      <div className="flex items-center gap-6">

        <div className="relative">

          <FiSearch
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            placeholder="Search..."
            className="pl-10 pr-4 py-2 rounded-xl bg-slate-100 outline-none w-72"
          />

        </div>

        <button>
          <FiBell size={22} />
        </button>

        <button>
          <FiMoon size={22} />
        </button>

        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          J
        </div>

      </div>

    </header>
  );
}