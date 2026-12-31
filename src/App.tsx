import { useState } from "react";
import Sidebar, { type Page } from "./components/Sidebar";
import Dashboard from "./components/Dashboard";

function App() {
  const [activePage, setActivePage] = useState<Page>("Dashboard");

  return (
    <div className="min-h-screen bg-[#0B1220] text-white flex flex-col md:flex-row">

      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="flex-1 min-w-0 p-8">

        {activePage === "Dashboard" ? (
          <Dashboard />
        ) : (
          <section>

            <h2 className="text-3xl font-bold">
              {activePage}
            </h2>

            <p className="mt-2 text-[#94A3B8]">
              Manage your {activePage.toLowerCase()} here.
            </p>

          </section>
        )}

      </main>

    </div>
  );
}

export default App;