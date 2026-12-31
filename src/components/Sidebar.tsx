import {
  LayoutDashboard,
  Ticket,
  BookOpen,
  Settings,
  ChartNoAxesColumn,
} from "lucide-react";

const navigationItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Tickets", icon: Ticket },
  { label: "Knowledge Base", icon: BookOpen },
  { label: "Settings", icon: Settings },
  { label: "Reports", icon: ChartNoAxesColumn },
] as const;

export type Page = (typeof navigationItems)[number]["label"];

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="w-full md:w-64 md:shrink-0 bg-[#131E30] p-6">

      <h1 className="text-2xl font-bold text-[#5EEAD4]">
        ResolveAI
      </h1>

      <p className="text-sm text-[#94A3B8] mt-1">
        Intelligent Support Desk
      </p>

      <nav aria-label="Main navigation">
        <ul className="mt-10 space-y-2">

          {navigationItems.map(({ label, icon: Icon }) => (
            <li key={label}>
              <button
                type="button"
                onClick={() => onNavigate(label)}
                aria-current={activePage === label ? "page" : undefined}
                className={`w-full flex items-center gap-3 text-left
                  px-4 py-3 rounded-lg transition-colors cursor-pointer ${
                    activePage === label
                      ? "bg-[#5EEAD4]/10 text-[#5EEAD4]"
                      : "text-[#94A3B8] hover:bg-white/5"
                  }`}
              >
                <Icon size={20} aria-hidden="true" />
                {label}
              </button>
            </li>
          ))}

        </ul>
      </nav>

    </aside>
  );
}

export default Sidebar;