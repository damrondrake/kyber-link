"use client";

import { useState } from "react";
import { Hexagon, LayoutDashboard, Bookmark, Rocket, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Watchlist", href: "/watchlist", icon: Bookmark },
  { label: "Launches", href: "/launches", icon: Rocket },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-[rgba(0,212,255,0.12)] bg-[#0a0a0f]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">

          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Hexagon
                className="h-7 w-7 text-[#00d4ff] transition-all duration-300 group-hover:rotate-30 group-hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.8)]"
                strokeWidth={1.5}
                fill="rgba(0,212,255,0.08)"
              />
              <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-[#00d4ff] tracking-widest">
                KL
              </span>
            </div>
            <span className="font-mono text-sm font-bold tracking-[0.2em] text-[#e2e8f0] uppercase">
              Kyber<span className="text-[#00d4ff]">-Link</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono tracking-wider text-[#64748b] uppercase transition-all duration-200 hover:text-[#00d4ff] hover:bg-[rgba(0,212,255,0.06)]"
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </a>
            ))}
          </nav>

          {/* Live status + mobile toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded border border-[rgba(0,255,136,0.2)] bg-[rgba(0,255,136,0.05)]">
              <span className="live-dot" />
              <span className="font-mono text-[10px] tracking-[0.15em] text-[#00ff88] uppercase">Live</span>
            </div>
            <button
              className="md:hidden p-1.5 rounded text-[#64748b] hover:text-[#00d4ff] hover:bg-[rgba(0,212,255,0.06)] transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-[rgba(0,212,255,0.12)] bg-[#0a0a0f]/95 px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-2 px-3 py-2.5 rounded text-sm font-mono tracking-wider text-[#64748b] uppercase transition-colors hover:text-[#00d4ff] hover:bg-[rgba(0,212,255,0.06)]"
              onClick={() => setMobileOpen(false)}
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
