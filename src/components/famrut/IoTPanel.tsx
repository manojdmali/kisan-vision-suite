import { Activity, Droplets, Thermometer, Wind } from "lucide-react";

const stats = [
  { icon: Droplets, label: "Soil pH", value: "6.8", unit: "", tone: "agri" },
  { icon: Activity, label: "Nitrogen", value: "42", unit: "mg/kg", tone: "agri" },
  { icon: Thermometer, label: "Ambient", value: "34.2", unit: "°C", tone: "saffron" },
  { icon: Wind, label: "Humidity", value: "65", unit: "%", tone: "agri" },
];

// Build a smooth-ish sparkline path
const points = [22, 24, 23, 26, 30, 28, 32, 36, 34, 38, 40, 37, 42, 44, 41, 46, 50, 48, 52, 56, 54, 58, 60, 57];

function buildPath(vals: number[], w: number, h: number) {
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const step = w / (vals.length - 1);
  const norm = (v: number) => h - ((v - min) / (max - min)) * (h - 4) - 2;
  return vals.map((v, i) => `${i === 0 ? "M" : "L"} ${i * step} ${norm(v)}`).join(" ");
}

export function IoTPanel() {
  const w = 320, h = 80;
  const path = buildPath(points, w, h);
  return (
    <section className="bg-card border border-border rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-agri-light text-agri grid place-items-center">
            <Activity className="size-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm">IoT Live Stream</h3>
            <p className="text-[11px] text-muted-foreground">ThingsBoard · Ludhiana cluster</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-agri">
          <span className="size-1.5 bg-agri rounded-full animate-pulse" /> LIVE
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="p-3 bg-surface-2 rounded-xl border border-border">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{s.label}</p>
                <Icon className={`size-3.5 ${s.tone === "agri" ? "text-agri" : "text-saffron"}`} />
              </div>
              <p className="text-xl font-extrabold tracking-tight mt-1">
                {s.value}
                <span className="text-xs font-medium text-muted-foreground ml-1">{s.unit}</span>
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            Soil Moisture · 24h
          </p>
          <p className="text-[10px] font-mono text-agri">+18% trend</p>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-20" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="iot-grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.42 0.12 160)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="oklch(0.42 0.12 160)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L ${w} ${h} L 0 ${h} Z`} fill="url(#iot-grad)" />
          <path d={path} fill="none" stroke="oklch(0.42 0.12 160)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}