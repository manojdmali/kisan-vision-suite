import { FileBarChart2, TrendingUp } from "lucide-react";

const crops = [
  { name: "Cotton (Short Fiber)", delta: "+22.5%", state: "HIGH DEMAND", value: 75, tone: "agri" },
  { name: "Wheat (HD-2967)", delta: "+12.0%", state: "Steady", value: 62, tone: "agri" },
  { name: "Sugarcane", delta: "−8.3%", state: "Oversupply", value: 38, tone: "saffron" },
];

export function AIPredictions() {
  return (
    <section className="bg-card border border-border rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-agri-light text-agri grid place-items-center">
            <TrendingUp className="size-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm">AI Demand & Supply</h3>
            <p className="text-[11px] text-muted-foreground">Forecast horizon · 90 days</p>
          </div>
        </div>
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">YoY</span>
      </div>

      <div className="space-y-4">
        {crops.map((c) => (
          <div key={c.name}>
            <div className="flex items-center justify-between mb-1.5">
              <div>
                <p className="text-xs font-semibold">{c.name}</p>
                <p className="text-lg font-extrabold tracking-tight">{c.delta}</p>
              </div>
              <span
                className={`text-[10px] font-bold uppercase tracking-tight ${
                  c.tone === "agri" ? "text-agri" : "text-saffron"
                }`}
              >
                {c.state}
              </span>
            </div>
            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${c.tone === "agri" ? "bg-agri" : "bg-saffron"}`}
                style={{ width: `${c.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground italic leading-relaxed">
          “Shift <b>15%</b> of Sugarcane acreage to Pulses in Northern Hubs to optimize realization.”
        </p>
        <button className="mt-3 w-full py-2.5 bg-ink text-white text-xs font-bold rounded-lg uppercase tracking-wider hover:opacity-90 inline-flex items-center justify-center gap-2">
          <FileBarChart2 className="size-3.5" />
          Generate AI Report
        </button>
      </div>
    </section>
  );
}