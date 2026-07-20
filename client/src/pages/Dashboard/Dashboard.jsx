import DashboardLayout from "../../components/Layout/DashboardLayout";

import KPIGrid from "../../components/dashboard/KPIGrid";
import TicketTrendChart from "../../components/Dashboard/TicketTrendChart";
import PriorityChart from "../../components/Dashboard/PriorityChart";

export default function Dashboard() {
  return (
    <DashboardLayout>

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back, Jab. Here's what's happening across your service desk today.
        </p>

      </div>

      <KPIGrid />

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

        <div className="xl:col-span-2">
         <TicketTrendChart />
        </div>

        <PriorityChart />

        </div>

      

    </DashboardLayout>
  );
}