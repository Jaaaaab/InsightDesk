import {
  FiClipboard,
  FiCheckCircle,
  FiClock,
  FiTrendingUp,
} from "react-icons/fi";

import KPICard from "./KPICard";

export default function KPIGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <KPICard
        title="Open Tickets"
        value="23"
        subtitle="+3 from yesterday"
        icon={<FiClipboard />}
        color="bg-blue-600"
      />

      <KPICard
        title="Resolved Today"
        value="14"
        subtitle="Excellent progress"
        icon={<FiCheckCircle />}
        color="bg-green-500"
      />

      <KPICard
        title="Average Response"
        value="2h 18m"
        subtitle="Within SLA"
        icon={<FiClock />}
        color="bg-orange-500"
      />

      <KPICard
        title="SLA Compliance"
        value="96.8%"
        subtitle="Above target"
        icon={<FiTrendingUp />}
        color="bg-purple-600"
      />

    </div>
  );
}