import { AlertTriangle, Bug, CloudRain, MessageSquare, Smartphone, Bell, Sparkles } from "lucide-react";

const alerts = [
  {
    icon: CloudRain,
    title: "Unseasonal Rainfall Warning",
    body: "Punjab–Haryana border. Broadcast triggered for 45,128 farmers.",
    tone: "danger",
    tag: "Weather Rule",
    time: "2m ago",
    channels: ["SMS", "WhatsApp", "Push"],
  },
  {
    icon: Bug,
    title: "Pest Outbreak Prediction",
    body: "AI detected early signs of Locust migration in Rajasthan sectors.",
    tone: "warning",
    tag: "AI Insight",
    time: "14m ago",
    channels: ["Push", "In-app"],
  },
  {
    icon: AlertTriangle,
    title: "Critical Soil Moisture",
    body: "Bathinda District — Wheat crop stress imminent. Irrigation advised.",
    tone: "danger",
    tag: "IoT Trigger",
    time: "31m ago",
    channels: ["WhatsApp", "SMS"],
  },
  {
    icon: Sparkles,
    title: "Mandi Price Anomaly",
    body: "Tomato prices in Kolar spiked 22% — surplus alert.",
    tone: "info",
    tag: "AI Insight",
    time: "1h ago",
    channels: ["In-app"],
  },
];

const toneMap = {
  danger: { border: "border-l-red-500", bg: "bg-red-50/60", text: "text-red-700", chip: "text-red-700 bg-red-50 border-red-100" },
  warning: { border: "border-l-saffron", bg: "bg-saffron-light/60", text: "text-saffron", chip: "text-saffron bg-saffron-light border-saffron/20" },
  info: { border: "border-l-agri", bg: "bg-agri-light/60", text: "text-agri", chip: "text-agri bg-agri-light border-agri/20" },
} as const;

const channelIcon = { SMS: Smartphone, WhatsApp: MessageSquare, Push: Bell, "In-app": Bell } as const;

export function AlertsPanel() {
  return (
    <section className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
      <div className="p-5 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-red-50 text-red-600 grid place-items-center">
            <Bell className="size-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Centralized Alert Engine</h3>
            <p className="text-[11px] text-muted-foreground">Rule-based + AI-triggered · Celery workers</p>
          </div>
        </div>
        <span className="px-2.5 py-1 bg-red-50 text-red-700 text-[10px] font-bold rounded-full border border-red-100">
          4 CRITICAL
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4">
        {alerts.map((a) => {
          const t = toneMap[a.tone as keyof typeof toneMap];
          const Icon = a.icon;
          return (
            <article key={a.title} className={`p-4 border-l-4 ${t.border} ${t.bg} rounded-r-xl`}>
              <div className="flex items-start gap-3">
                <Icon className={`size-4 mt-0.5 shrink-0 ${t.text}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-tight ${t.text}`}>{a.tag}</span>
                    <span className="text-[10px] text-muted-foreground">{a.time}</span>
                  </div>
                  <p className="text-sm font-bold leading-snug">{a.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{a.body}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {a.channels.map((c) => {
                      const CIcon = channelIcon[c as keyof typeof channelIcon];
                      return (
                        <span
                          key={c}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold rounded border ${t.chip}`}
                        >
                          <CIcon className="size-2.5" />
                          {c}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}