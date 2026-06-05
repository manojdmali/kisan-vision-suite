import { Bell, Languages, Mic, Search, User2 } from "lucide-react";
import { useState } from "react";

export function AppHeader() {
  const [lang, setLang] = useState<"EN" | "HI">("EN");
  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <div className="size-10 bg-agri rounded-xl grid place-items-center text-agri-foreground font-extrabold shadow-sm">
          <span>F</span>
        </div>
        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-agri uppercase leading-none">
            Famrut <span className="text-muted-foreground font-light italic">3.0</span>
          </h1>
          <p className="text-[10px] text-muted-foreground font-semibold tracking-[0.18em] uppercase mt-1">
            National Agri-Intelligence Portal
          </p>
        </div>
      </div>

      <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <input
          aria-label="Search states, districts, schemes"
          placeholder="Search states, districts, schemes…"
          className="w-full pl-10 pr-3 h-10 rounded-lg border border-border bg-surface-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-agri-light rounded-full border border-agri/15">
          <span className="size-2 bg-agri rounded-full animate-pulse" />
          <span className="text-xs font-semibold text-agri">Live · 28 States</span>
        </div>

        <button
          onClick={() => setLang(lang === "EN" ? "HI" : "EN")}
          className="text-xs font-bold px-3 h-9 border border-border rounded-lg hover:bg-secondary inline-flex items-center gap-1.5"
          aria-label="Toggle language"
        >
          <Languages className="size-3.5" />
          {lang === "EN" ? "EN" : "हिं"}
        </button>

        <button
          className="size-9 rounded-lg bg-saffron text-white grid place-items-center shadow-sm hover:opacity-90"
          aria-label="Activate voice agent"
        >
          <Mic className="size-4" />
        </button>

        <button className="relative size-9 rounded-lg border border-border grid place-items-center hover:bg-secondary" aria-label="Notifications">
          <Bell className="size-4" />
          <span className="absolute top-1.5 right-1.5 size-2 bg-saffron rounded-full ring-2 ring-card" />
        </button>

        <div className="flex items-center gap-2 pl-3 border-l border-border">
          <div className="hidden lg:block text-right leading-tight">
            <p className="text-xs font-bold">Dr. A. Sharma</p>
            <p className="text-[10px] text-muted-foreground">Agri-Commissioner</p>
          </div>
          <div className="size-9 rounded-full bg-agri-light grid place-items-center border border-border text-agri">
            <User2 className="size-4" />
          </div>
        </div>
      </div>
    </header>
  );
}