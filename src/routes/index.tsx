import { createFileRoute } from "@tanstack/react-router";
import { AppHeader } from "@/components/famrut/AppHeader";
import { AppSidebar } from "@/components/famrut/AppSidebar";
import { KpiTiles } from "@/components/famrut/KpiTiles";
import { MapPanel } from "@/components/famrut/MapPanel";
import { AlertsPanel } from "@/components/famrut/AlertsPanel";
import { VoiceAgent } from "@/components/famrut/VoiceAgent";
import { AIPredictions } from "@/components/famrut/AIPredictions";
import { IoTPanel } from "@/components/famrut/IoTPanel";
import { WeatherAdvisory } from "@/components/famrut/WeatherAdvisory";
import { SchemesPanel } from "@/components/famrut/SchemesPanel";
import { QuickActions } from "@/components/famrut/QuickActions";
import { StatusFooter } from "@/components/famrut/StatusFooter";
import { ExpenseChat } from "@/components/famrut/ExpenseChat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FAMRUT 3.0 — National Agri-Intelligence Portal" },
      {
        name: "description",
        content:
          "Government-grade agri command center: live India crop heatmap, AI demand-supply forecasts, smart alerts, IoT telemetry, voice agent in Hindi & English, and scheme eligibility.",
      },
      { property: "og:title", content: "FAMRUT 3.0 — National Agri-Intelligence Portal" },
      { property: "og:description", content: "Mission-control dashboard for India's agriculture department." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col font-sans">
      <AppHeader />
      <div className="flex flex-1 min-h-0">
        <AppSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6 max-w-[1700px] mx-auto">
            <header className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold text-agri uppercase tracking-[0.2em]">
                  Command Center · Kharif 2026
                </p>
                <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight mt-1">
                  Good morning, Dr. Sharma.
                </h2>
                <p className="text-sm text-muted-foreground">
                  14.2M farmers active · 4 critical alerts need attention.
                </p>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                <span className="size-1.5 bg-agri rounded-full animate-pulse" />
                Last sync · 12 sec ago
              </div>
            </header>

            <KpiTiles />

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 xl:col-span-8 space-y-6">
                <MapPanel />
                <AlertsPanel />
                <ExpenseChat />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <WeatherAdvisory />
                  <SchemesPanel />
                </div>
              </div>
              <div className="col-span-12 xl:col-span-4 space-y-6">
                <VoiceAgent />
                <AIPredictions />
                <IoTPanel />
                <QuickActions />
              </div>
            </div>
          </div>
          <StatusFooter />
        </main>
      </div>
    </div>
  );
}
