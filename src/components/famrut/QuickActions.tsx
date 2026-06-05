import { Mic, Receipt, Video } from "lucide-react";

export function QuickActions() {
  return (
    <section className="grid grid-cols-1 gap-3">
      <article className="bg-ink text-white rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Farmer ↔ Expert</p>
            <p className="text-base font-bold mt-1">Dr. Ramesh Kumar</p>
            <p className="text-[11px] opacity-70">Wheat Pathology · Available</p>
          </div>
          <button className="py-2.5 pl-3 pr-4 bg-agri text-white rounded-lg flex items-center gap-2 hover:opacity-90 shadow-sm">
            <Video className="size-4" />
            <span className="text-xs font-bold">Start Call</span>
          </button>
        </div>
      </article>

      <div className="grid grid-cols-2 gap-3">
        <button className="bg-card border border-border rounded-2xl p-4 hover:border-agri/40 transition-colors text-left">
          <div className="size-8 rounded-lg bg-saffron-light text-saffron grid place-items-center mb-2">
            <Receipt className="size-4" />
          </div>
          <p className="text-xs font-bold">Capture Expense</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">Voice or text · ₹</p>
        </button>
        <button className="bg-card border border-border rounded-2xl p-4 hover:border-agri/40 transition-colors text-left">
          <div className="size-8 rounded-lg bg-agri-light text-agri grid place-items-center mb-2">
            <Mic className="size-4" />
          </div>
          <p className="text-xs font-bold">Talk to Asha</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">Hindi · English</p>
        </button>
      </div>
    </section>
  );
}