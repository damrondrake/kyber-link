import type { LucideIcon } from "lucide-react";

type Status = "online" | "offline" | "warning" | "loading";

interface StatusCardProps {
  title: string;
  value: string;
  unit?: string;
  icon: LucideIcon;
  status: Status;
  description: string;
  delay?: number;
}

const STATUS_CONFIG: Record<Status, { color: string; label: string; dotClass: string }> = {
  online:  { color: "#00ff88", label: "ONLINE",  dotClass: "bg-[#00ff88] animate-[live-blink_1.5s_ease-in-out_infinite]" },
  offline: { color: "#ff4444", label: "OFFLINE", dotClass: "bg-[#ff4444]" },
  warning: { color: "#ffaa00", label: "WARNING", dotClass: "bg-[#ffaa00] animate-[live-blink_0.8s_ease-in-out_infinite]" },
  loading: { color: "#64748b", label: "SYNCING", dotClass: "bg-[#64748b] animate-pulse" },
};

export function StatusCard({ title, value, unit, icon: Icon, status, description, delay = 0 }: StatusCardProps) {
  const cfg = STATUS_CONFIG[status];

  return (
    <div
      className="relative overflow-hidden rounded-lg kyber-border kyber-border-hover grid-texture bg-[#0f1117] p-6 flex flex-col gap-4 fade-up opacity-0"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      {/* Top row: icon + status badge */}
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-center h-10 w-10 rounded-md bg-[rgba(0,212,255,0.08)] border border-[rgba(0,212,255,0.15)]">
          <Icon className="h-5 w-5 text-[#00d4ff]" strokeWidth={1.5} />
        </div>
        <div
          className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-mono tracking-widest uppercase"
          style={{
            color: cfg.color,
            borderColor: `${cfg.color}33`,
            background: `${cfg.color}0d`,
          }}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotClass}`} />
          {cfg.label}
        </div>
      </div>

      {/* Value */}
      <div>
        <p className="font-mono text-[11px] tracking-[0.2em] text-[#64748b] uppercase mb-1">{title}</p>
        <div className="flex items-baseline gap-2">
          <span className="data-text font-mono text-3xl font-bold text-[#e2e8f0] tabular-nums">
            {value}
          </span>
          {unit && (
            <span className="font-mono text-xs text-[#64748b] tracking-wider uppercase">{unit}</span>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="font-mono text-[11px] text-[#64748b] leading-relaxed tracking-wide border-t border-[rgba(0,212,255,0.08)] pt-3">
        {description}
      </p>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-px h-8 bg-gradient-to-b from-[#00d4ff] to-transparent opacity-40" />
        <div className="absolute top-0 right-0 h-px w-8 bg-gradient-to-l from-[#00d4ff] to-transparent opacity-40" />
      </div>
    </div>
  );
}
