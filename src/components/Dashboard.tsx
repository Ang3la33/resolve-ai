import { Ticket, Inbox, Clock, CircleCheck } from "lucide-react";
import StatCard from "./StatCard";

function Dashboard() {
  return (
    <section>

      <h2 className="text-3xl font-bold">
        Dashboard
      </h2>

      <p className="mt-2 text-[#94A3B8]">
        Welcome to your AI-powered support desk.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        <StatCard
          title="Total Tickets"
          value={48}
          color="text-[#5EEAD4]"
          icon={Ticket}
        />

        <StatCard
          title="Open Tickets"
          value={12}
          color="text-amber-400"
          icon={Inbox}
        />

        <StatCard
          title="In Progress"
          value={8}
          color="text-[#818CF8]"
          icon={Clock}
        />

        <StatCard
          title="Resolved"
          value={28}
          color="text-emerald-400"
          icon={CircleCheck}
        />

      </div>

    </section>
  );
}

export default Dashboard;