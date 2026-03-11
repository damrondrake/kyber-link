import { Plane, Satellite, Rocket, ChevronRight, Globe, ShieldCheck, Zap } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { StatusCard } from "@/components/status-card";

// Placeholder data — these values will be replaced by live API calls in Sprint 2
const PLACEHOLDER_STATS = {
  aircraft:   { value: "9,241",  unit: "aircraft",   status: "online"  as const },
  satellites: { value: "847",    unit: "objects",     status: "online"  as const },
  nextLaunch: { value: "T-14:32", unit: "hrs",        status: "warning" as const },
};

const FEATURES = [
  {
    icon: Globe,
    title: "Global Coverage",
    desc: "Track every ADS-B equipped aircraft and catalogued satellite in real time across the entire planet.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    desc: "All API keys remain server-side. Row-Level Security in Supabase ensures your watchlists are private.",
  },
  {
    icon: Zap,
    title: "Sub-10s Refresh",
    desc: "Aviation data refreshes every 10 seconds. Satellite positions every 30. Mission-critical latency.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Scan overlay — purely decorative */}
      <div className="scan-overlay fixed inset-0 pointer-events-none z-10" aria-hidden />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        {/* Background grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
          }}
          aria-hidden
        />

        <div className="relative mx-auto max-w-4xl text-center">
          {/* System badge */}
          <div className="fade-up opacity-0 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(0,212,255,0.25)] bg-[rgba(0,212,255,0.06)] mb-8">
            <span className="live-dot" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#00d4ff] uppercase">
              System Operational
            </span>
          </div>

          {/* Main headline */}
          <h1 className="fade-up opacity-0 delay-100 font-mono font-bold leading-none tracking-tight mb-6">
            <span className="block text-4xl sm:text-6xl lg:text-7xl text-[#e2e8f0]">
              KYBER
            </span>
            <span
              className="block text-4xl sm:text-6xl lg:text-7xl"
              style={{
                color: "#00d4ff",
                textShadow: "0 0 40px rgba(0,212,255,0.5), 0 0 80px rgba(0,212,255,0.2)",
              }}
            >
              LINK
            </span>
            <span className="block text-sm sm:text-base font-mono tracking-[0.4em] text-[#64748b] mt-4 uppercase">
              Tactical Space & Aviation Command
            </span>
          </h1>

          {/* Subheadline */}
          <p className="fade-up opacity-0 delay-200 mx-auto max-w-2xl text-[#64748b] font-mono text-sm sm:text-base leading-relaxed tracking-wide mb-10">
            Real-time awareness for every aircraft, satellite, and launch vehicle on the planet.
            Built for operators who need signal, not noise.
          </p>

          {/* CTA buttons */}
          <div className="fade-up opacity-0 delay-300 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/dashboard"
              className="group flex items-center gap-2 px-6 py-3 rounded-md bg-[#00d4ff] text-[#0a0a0f] font-mono text-sm font-bold tracking-widest uppercase transition-all duration-200 hover:bg-white hover:shadow-[0_0_30px_rgba(0,212,255,0.4)]"
            >
              Open Command Center
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/launches"
              className="flex items-center gap-2 px-6 py-3 rounded-md border border-[rgba(0,212,255,0.25)] text-[#00d4ff] font-mono text-sm tracking-widest uppercase transition-all duration-200 hover:border-[rgba(0,212,255,0.6)] hover:bg-[rgba(0,212,255,0.06)]"
            >
              <Rocket className="h-4 w-4" />
              Next Launch
            </a>
          </div>
        </div>
      </section>

      {/* ── Status Cards ─────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mx-auto max-w-7xl">
          {/* Section label */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.3)] to-transparent" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#64748b] uppercase">
              Live Feed Status
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[rgba(0,212,255,0.3)] to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatusCard
              icon={Plane}
              title="Aviation Feed"
              value={PLACEHOLDER_STATS.aircraft.value}
              unit={PLACEHOLDER_STATS.aircraft.unit}
              status={PLACEHOLDER_STATS.aircraft.status}
              description="OpenSky Network — ADS-B transponder data. Refreshes every 10 seconds."
              delay={100}
            />
            <StatusCard
              icon={Satellite}
              title="Satellite Feed"
              value={PLACEHOLDER_STATS.satellites.value}
              unit={PLACEHOLDER_STATS.satellites.unit}
              status={PLACEHOLDER_STATS.satellites.status}
              description="N2YO — TLE-derived orbital positions. 847 objects currently above the horizon."
              delay={200}
            />
            <StatusCard
              icon={Rocket}
              title="Next Launch"
              value={PLACEHOLDER_STATS.nextLaunch.value}
              unit={PLACEHOLDER_STATS.nextLaunch.unit}
              status={PLACEHOLDER_STATS.nextLaunch.status}
              description="SpaceX — Falcon 9 · Starlink Group 12-1 · SLC-40, Cape Canaveral."
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* ── Feature Grid ─────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24 border-t border-[rgba(0,212,255,0.08)]">
        <div className="mx-auto max-w-7xl pt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="fade-up opacity-0 flex flex-col gap-3 p-6 rounded-lg border border-[rgba(0,212,255,0.08)] bg-[rgba(0,212,255,0.02)] hover:border-[rgba(0,212,255,0.2)] transition-colors duration-300"
                style={{ animationDelay: `${i * 100 + 400}ms`, animationFillMode: "forwards" }}
              >
                <Icon className="h-5 w-5 text-[#00d4ff] opacity-80" strokeWidth={1.5} />
                <h3 className="font-mono text-sm font-semibold text-[#e2e8f0] tracking-wide">{title}</h3>
                <p className="font-mono text-xs text-[#64748b] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t border-[rgba(0,212,255,0.08)] px-4 sm:px-6 lg:px-8 py-6">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-[#64748b] tracking-widest uppercase">
            Kyber-Link © 2026
          </span>
          <span className="font-mono text-[11px] text-[#64748b] tracking-wider">
            Data: OpenSky · N2YO · SpaceX API
          </span>
        </div>
      </footer>
    </div>
  );
}
