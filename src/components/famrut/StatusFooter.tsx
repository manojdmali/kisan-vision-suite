export function StatusFooter() {
  return (
    <footer className="bg-card border-t border-border px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap gap-4">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">v3.0.12-stable</p>
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest border-l border-border pl-4">
          Seed automation · Active
        </p>
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest border-l border-border pl-4">
          Celery workers · 12/12
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="size-2 bg-agri rounded-full animate-pulse" />
        <p className="text-[10px] font-bold text-foreground uppercase tracking-widest">
          Secured · Govt Gateway · MeitY
        </p>
      </div>
    </footer>
  );
}