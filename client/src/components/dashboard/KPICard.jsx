export default function KPICard({
  title,
  value,
  subtitle,
  icon,
  color = "bg-blue-500",
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2 text-slate-800">
            {value}
          </h2>

          <p className="text-sm text-slate-400 mt-2">
            {subtitle}
          </p>

        </div>

        <div
          className={`${color} w-14 h-14 rounded-xl flex items-center justify-center text-white text-xl`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}