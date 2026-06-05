import { Users, Wheat, TriangleAlert, BrainCircuit } from "lucide-react";

const kpis = [
  { icon: Users, label: "Farmers Connected", value: "12,482,091", delta: "+4.2% MoM", positive: true },
  { icon: Wheat, label: "Hectares Monitored", value: "84.2M", delta: "Stable", positive: true },
  { icon: TriangleAlert, label: "Active Alerts", value: "1,402", delta: "82 critical", positive: false },
  { icon: BrainCircuit, label: "Prediction Accuracy", value: "94.8%", delta: "AI Verified", positive: true },
];

export function KpiTiles() {
  return (
    <section aria-label="Key indicators" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((k) => {
        const Icon = k.icon;
        return (
          <div key={k.label} className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{k.label}</p>
                <p className="text-2xl lg:text-3xl font-extrabold tracking-tight mt-2">{k.value}</p>
              </div>
              <div className="size-9 rounded-lg bg-agri-light text-agri grid place-items-center">
                <Icon className="size-4" />
              </div>
            </div>
            <p className={`mt-3 text-xs font-semibold ${k.positive ? "text-agri" : "text-saffron"}`}>
              {k.delta}
            </p>
          </div>
        );
      })}
    </section>
  );
}