import { Mic, Volume2 } from "lucide-react";

export function VoiceAgent() {
  const bars = [4, 8, 12, 10, 6, 8, 10, 5, 7, 11, 9, 4];
  return (
    <section className="relative bg-agri text-agri-foreground rounded-2xl p-6 shadow-lg overflow-hidden">
      <div className="absolute -right-12 -bottom-12 size-48 bg-white/5 rounded-full" aria-hidden />
      <div className="absolute -left-16 -top-16 size-40 bg-white/5 rounded-full" aria-hidden />

      <div className="relative">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-white/15 border border-white/25 grid place-items-center backdrop-blur">
              <Mic className="size-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">Asha · Voice Agent</p>
              <p className="text-[10px] opacity-60">Whisper STT · Context-aware · Hindi + English</p>
            </div>
          </div>
          <span className="text-[10px] font-bold bg-white/15 px-2 py-1 rounded-full">LIVE</span>
        </div>

        <blockquote className="text-lg lg:text-xl font-light leading-snug mb-3">
          “मेरे <span className="font-bold border-b border-white/40">विदर्भ</span> के खेत में मिट्टी की नमी कैसी है?”
        </blockquote>
        <p className="text-xs opacity-70 italic">
          “How is the soil moisture in my Vidarbha plot today?”
        </p>

        <div className="mt-5 flex items-end gap-1 h-12">
          {bars.map((h, i) => (
            <span
              key={i}
              className="w-1 bg-white rounded-full animate-pulse"
              style={{ height: `${h * 4}px`, animationDelay: `${i * 80}ms`, opacity: 0.4 + (h / 12) * 0.6 }}
            />
          ))}
          <Volume2 className="size-4 ml-auto opacity-60" />
        </div>

        <div className="mt-4 p-3 bg-white/10 rounded-lg border border-white/15 backdrop-blur">
          <p className="text-[10px] opacity-60 mb-1 font-bold uppercase tracking-widest">Agent Response</p>
          <p className="text-xs leading-relaxed">
            Vidarbha plot #482 — soil moisture <b>22%</b>. Recommend irrigation within 36 hrs. Issuing
            advisory in Marathi.
          </p>
        </div>
      </div>
    </section>
  );
}