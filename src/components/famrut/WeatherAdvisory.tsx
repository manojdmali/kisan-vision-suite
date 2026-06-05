import { CloudSun, Droplet, Sun, Wind } from "lucide-react";

const days = [
  { day: "Today", icon: Sun, temp: "34°", rain: "5%" },
  { day: "Tue", icon: CloudSun, temp: "32°", rain: "20%" },
  { day: "Wed", icon: Droplet, temp: "29°", rain: "70%" },
  { day: "Thu", icon: CloudSun, temp: "30°", rain: "40%" },
  { day: "Fri", icon: Sun, temp: "33°", rain: "10%" },
];

export function WeatherAdvisory() {
  return (
    <section className="bg-card border border-border rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-saffron-light text-saffron grid place-items-center">
            <CloudSun className="size-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Weather + Crop Advisory</h3>
            <p className="text-[11px] text-muted-foreground">Ludhiana · Wheat (Flowering stage)</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {days.map((d) => {
          const Icon = d.icon;
          return (
            <div key={d.day} className="flex flex-col items-center p-2 rounded-lg bg-surface-2 border border-border">
              <p className="text-[10px] font-bold text-muted-foreground uppercase">{d.day}</p>
              <Icon className="size-5 my-1.5 text-saffron" />
              <p className="text-sm font-bold">{d.temp}</p>
              <p className="text-[10px] text-agri font-bold flex items-center gap-0.5">
                <Droplet className="size-2.5" />
                {d.rain}
              </p>
            </div>
          );
        })}
      </div>
      <div className="mt-4 p-3 bg-agri-light border border-agri/15 rounded-lg">
        <p className="text-[10px] font-bold text-agri uppercase tracking-widest mb-1 flex items-center gap-1.5">
          <Wind className="size-3" />
          Personalised Advisory
        </p>
        <p className="text-xs text-foreground leading-relaxed">
          Rain likely on Wed — defer urea top-dressing by 48 hrs and inspect for rust post-bloom.
        </p>
      </div>
    </section>
  );
}