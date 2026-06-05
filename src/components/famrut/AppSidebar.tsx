import {
  LayoutDashboard,
  Map,
  Radio,
  Mic,
  Bell,
  CloudSun,
  Video,
  Wallet,
  Landmark,
  FileBarChart2,
  Settings,
} from "lucide-react";
import { useState } from "react";

const items = [
  { icon: LayoutDashboard, label: "Command Center", active: true },
  { icon: Map, label: "Map Insights" },
  { icon: Radio, label: "IoT Telemetry" },
  { icon: Bell, label: "Alert Engine" },
  { icon: Mic, label: "Voice Agent" },
  { icon: CloudSun, label: "Weather Advisory" },
  { icon: Video, label: "Expert Connect" },
  { icon: Wallet, label: "Expenses" },
  { icon: Landmark, label: "Govt Schemes" },
  { icon: FileBarChart2, label: "AI Reports" },
];

export function AppSidebar() {
  const [active, setActive] = useState("Command Center");
  return (
    <nav className="hidden md:flex w-20 lg:w-64 bg-card border-r border-border flex-col p-3 gap-1 shrink-0">
      <div className="px-3 py-2 mb-2 hidden lg:block">
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">Modules</p>
      </div>
      <div className="flex-1 flex flex-col gap-1">
        {items.map((it) => {
          const Icon = it.icon;
          const isActive = active === it.label;
          return (
            <button
              key={it.label}
              onClick={() => setActive(it.label)}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors w-full text-left ${
                isActive
                  ? "bg-agri-light text-agri"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <Icon className={`size-4 shrink-0 ${isActive ? "text-agri" : ""}`} />
              <span className="hidden lg:inline truncate">{it.label}</span>
              {isActive && <span className="hidden lg:inline ml-auto size-1.5 rounded-full bg-agri" />}
            </button>
          );
        })}
      </div>

      <div className="mt-auto space-y-2">
        <div className="hidden lg:block p-4 bg-ink text-white rounded-xl">
          <p className="text-[10px] text-white/60 uppercase tracking-[0.18em] font-bold mb-2">
            Deployment
          </p>
          <p className="text-xs font-semibold">Docker · FastAPI</p>
          <div className="w-full h-1 bg-white/10 mt-3 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-agri rounded-full" />
          </div>
          <p className="text-[10px] text-white/50 mt-2 font-mono">v3.0.12-stable</p>
        </div>
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary w-full">
          <Settings className="size-4" />
          <span className="hidden lg:inline">Settings</span>
        </button>
      </div>
    </nav>
  );
}