import { ChevronRight, Landmark, ShieldCheck } from "lucide-react";

const schemes = [
  { name: "PM-KISAN Nidhi", desc: "Direct Benefit Transfer", match: 98, status: "Eligible", tone: "agri" },
  { name: "PMFBY Crop Insurance", desc: "Premium subsidy active", match: 92, status: "Apply Now", tone: "agri" },
  { name: "Soil Health Card", desc: "Renewal scheduled", match: 80, status: "Renew Soon", tone: "saffron" },
  { name: "KCC Loan Subvention", desc: "₹3L interest waiver", match: 74, status: "Eligible", tone: "agri" },
];

export function SchemesPanel() {
  return (
    <section className="bg-card border border-border rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-agri-light text-agri grid place-items-center">
            <Landmark className="size-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Government Schemes</h3>
            <p className="text-[11px] text-muted-foreground">Personalised eligibility match</p>
          </div>
        </div>
        <ShieldCheck className="size-4 text-agri" />
      </div>
      <ul className="space-y-2">
        {schemes.map((s) => (
          <li key={s.name}>
            <button className="w-full p-3 border border-border rounded-xl hover:border-agri/40 hover:bg-agri-light/40 transition-colors flex items-center gap-3 text-left">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold truncate">{s.name}</p>
                  <span className={`text-[10px] font-mono font-bold ${s.tone === "agri" ? "text-agri" : "text-saffron"}`}>
                    {s.match}%
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">{s.desc}</p>
                <div className="mt-2 h-1 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${s.tone === "agri" ? "bg-agri" : "bg-saffron"}`}
                    style={{ width: `${s.match}%` }}
                  />
                </div>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-tight shrink-0 ${s.tone === "agri" ? "text-agri" : "text-saffron"}`}>
                {s.status}
              </span>
              <ChevronRight className="size-4 text-muted-foreground shrink-0" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}