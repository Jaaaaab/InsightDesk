import {
  FiGrid,
  FiClipboard,
  FiBarChart2,
  FiUsers,
  FiFileText,
  FiSettings,
} from "react-icons/fi";

const menuItems = [
  {
    name: "Dashboard",
    icon: FiGrid,
  },
  {
    name: "Tickets",
    icon: FiClipboard,
  },
  {
    name: "Analytics",
    icon: FiBarChart2,
  },
  {
    name: "Users",
    icon: FiUsers,
  },
  {
    name: "Reports",
    icon: FiFileText,
  },
  {
    name: "Settings",
    icon: FiSettings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col">

      <div className="px-6 py-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">
          InsightDesk
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          Jabalazer Company
        </p>
      </div>

      <nav className="flex-1 mt-6">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className="w-full flex items-center gap-4 px-6 py-4 hover:bg-slate-800 transition"
            >
              <Icon size={20} />

              <span>{item.name}</span>
            </button>
          );
        })}

      </nav>

      <div className="border-t border-slate-800 p-6">

        <p className="font-semibold">
          Jab Lazer
        </p>

        <p className="text-sm text-slate-400">
          Administrator
        </p>

      </div>

    </aside>
  );
}