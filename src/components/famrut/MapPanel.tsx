import { useState } from "react";
import { Layers, Maximize2, MapPin, Minus, Plus, Sparkles } from "lucide-react";
import mapImg from "@/assets/india-heatmap.jpg";

const layers = ["Crop Yield", "Moisture", "Pest Risk", "Schemes"] as const;
const pins = [
  { top: "32%", left: "30%", state: "Punjab", crop: "Wheat", delta: "+12% demand", tone: "agri" },
  { top: "55%", left: "32%", state: "Maharashtra", crop: "Cotton", delta: "Pest risk", tone: "saffron" },
  { top: "42%", left: "44%", state: "Madhya Pradesh", crop: "Soybean", delta: "+14.2% growth", tone: "agri" },
  { top: "68%", left: "40%", state: "Karnataka", crop: "Ragi", delta: "Optimal", tone: "agri" },
];

export function MapPanel() {
  const [layer, setLayer] = useState<(typeof layers)[number]>("Crop Yield");
  const [view, setView] = useState<"state" | "district">("state");

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm flex flex-col">
      <div className="p-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-agri-light grid place-items-center text-agri">
            <Layers className="size-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Geospatial Crop Intelligence</h3>
            <p className="text-[11px] text-muted-foreground">28 states · 766 districts · Live AI overlay</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex p-0.5 bg-secondary rounded-lg">
            {(["state", "district"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md ${
                  view === v ? "bg-agri text-agri-foreground shadow-sm" : "text-muted-foreground"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            {layers.map((l) => (
              <button
                key={l}
                onClick={() => setLayer(l)}
                className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border transition ${
                  layer === l ? "bg-ink text-white border-ink" : "bg-card border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative flex-1 min-h-[520px] bg-surface-2 overflow-hidden">
        <img
          src={mapImg}
          alt="India crop distribution heatmap showing state-level intensity from green to saffron"
          className="absolute inset-0 w-full h-full object-contain p-4"
          width={1600}
          height={1280}
          loading="lazy"
        />

        {/* topo grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(var(--ink) 1px, transparent 1px), linear-gradient(90deg, var(--ink) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* pins */}
        {pins.map((p) => (
          <button
            key={p.state}
            style={{ top: p.top, left: p.left }}
            className="absolute -translate-x-1/2 -translate-y-full group"
            aria-label={`${p.state}: ${p.crop}, ${p.delta}`}
          >
            <span className="relative flex">
              <span
                className={`absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping ${
                  p.tone === "agri" ? "bg-agri" : "bg-saffron"
                }`}
              />
              <span
                className={`relative inline-flex size-3.5 rounded-full ring-4 ring-card ${
                  p.tone === "agri" ? "bg-agri" : "bg-saffron"
                }`}
              />
            </span>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-44 bg-card border border-border rounded-lg shadow-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-left">
              <p className="text-[10px] font-bold uppercase text-agri tracking-wider">{p.state}</p>
              <p className="text-sm font-bold">{p.crop}</p>
              <p className="text-[11px] text-muted-foreground mt-1">{p.delta}</p>
            </div>
          </button>
        ))}

        {/* floating tooltip */}
        <div className="absolute top-6 left-6 p-4 bg-card shadow-xl rounded-xl border border-border max-w-[230px]">
          <div className="flex items-center gap-2">
            <MapPin className="size-3.5 text-agri" />
            <p className="text-[10px] font-bold text-agri uppercase tracking-wider">Madhya Pradesh</p>
          </div>
          <p className="text-lg font-extrabold mt-1">Wheat Belt</p>
          <div className="mt-3 pt-3 border-t border-border space-y-1.5">
            <div className="flex justify-between text-[11px]">
              <span className="text-muted-foreground">Yield Forecast</span>
              <span className="font-bold">4.2 t/ha</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-muted-foreground">Demand</span>
              <span className="font-bold text-agri">+14.2%</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-muted-foreground">Land Polygons</span>
              <span className="font-bold">1,284</span>
            </div>
          </div>
        </div>

        {/* AI overlay badge bottom-left */}
        <div className="absolute bottom-6 left-6 p-4 bg-ink text-white rounded-xl shadow-xl max-w-xs">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="size-3.5 text-saffron" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em]">AI Distribution Insight</span>
          </div>
          <p className="text-sm leading-snug">
            <span className="text-saffron font-bold">38%</span> Wheat ·{" "}
            <span className="text-agri font-bold">24%</span> Rice · 18% Cotton · 12% Sugarcane · 8% Pulses
          </p>
        </div>

        {/* zoom controls */}
        <div className="absolute top-6 right-6 bg-card border border-border rounded-lg shadow-sm p-1 flex flex-col gap-1">
          <button className="size-8 grid place-items-center hover:bg-secondary rounded" aria-label="Zoom in">
            <Plus className="size-4" />
          </button>
          <button className="size-8 grid place-items-center hover:bg-secondary rounded" aria-label="Zoom out">
            <Minus className="size-4" />
          </button>
          <div className="h-px bg-border my-1" />
          <button className="size-8 grid place-items-center hover:bg-secondary rounded" aria-label="Fullscreen">
            <Maximize2 className="size-4" />
          </button>
        </div>

        {/* legend */}
        <div className="absolute bottom-6 right-6 bg-card border border-border rounded-lg shadow-sm p-3">
          <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2">
            {layer} Density
          </p>
          <div className="h-2 w-40 rounded-full bg-gradient-to-r from-agri via-yellow-400 to-saffron" />
          <div className="flex justify-between text-[9px] text-muted-foreground mt-1 font-mono">
            <span>Low</span>
            <span>Med</span>
            <span>High</span>
          </div>
        </div>
      </div>
    </div>
  );
}