import { motion } from 'motion/react'
import {
  MapPin,
  ChevronDown,
  BadgeCheck,
  Terminal,
} from 'lucide-react'
import SwiggyMark from './SwiggyMark.jsx'
import { POOL_CONFIG } from '../data/poolData.js'

const DEMO_TABS = [
  { id: 'live', label: '1. Live Pool', shortLabel: '1. Live' },
  { id: 'cutoff', label: '2. Cutoff & Pay', shortLabel: '2. Pay' },
  { id: 'track', label: '3. Gate Drop', shortLabel: '3. Track' },
  { id: 'launchpad', label: '4. Launchpad', shortLabel: '4. Launch' },
]

export default function Navbar({
  activeTab,
  onSelectTab,
  mcpCount,
  mcpPulseKey,
  onOpenMcp,
}) {
  return (
    <>
      <header className="sticky top-0 z-30 bg-brand-orange border-b border-light-primary/60 shadow-[0_2px_12px_rgba(28,31,46,0.06)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-[64px] md:h-[68px] flex items-center justify-between gap-2 md:gap-4">
          {/* Left: Swiggy mark + Campus Pool badge */}
          <button
            type="button"
            onClick={() => onSelectTab('live')}
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded-lg cursor-pointer"
          >
            <div className="w-9 h-9 rounded-[10px] overflow-hidden shadow-sm ring-1 ring-white/40 bg-white flex items-center justify-center">
              <SwiggyMark className="w-9 h-9" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-headline font-extrabold text-[18px] text-navy tracking-tight leading-none">
                Swiggy
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-navy font-label font-semibold text-[12px] leading-4 shadow-xs">
                Campus Pool
              </span>
            </div>
          </button>

          {/* Center: Location & Slot Pill */}
          <div className="hidden 2xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-light-outline-variant shadow-xs max-w-[285px] shrink-0">
            <MapPin className="w-3.5 h-3.5 text-light-primary shrink-0 fill-light-primary/15" />
            <span className="font-headline font-semibold text-[12px] text-navy truncate">
              {POOL_CONFIG.campusLocation} · {POOL_CONFIG.slotLabel}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-light-on-surface-variant shrink-0" />
          </div>

          {/* Right: Verified pill + 4-state Demo Switcher (desktop) + MCP Log */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Student Rewards Verified badge */}
            <span
              role="status"
              className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-success text-white font-label font-semibold text-[11px] leading-4 shadow-xs whitespace-nowrap"
            >
              <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Student Rewards Verified</span>
            </span>

            {/* 4-State Demo Switcher (md+) */}
            <div
              role="tablist"
              aria-label="Campus Pool demo stages"
              className="hidden md:inline-flex items-center bg-white p-1 rounded-full border border-light-outline-variant shadow-xs"
            >
              {DEMO_TABS.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectTab(tab.id)}
                    className={`relative px-2.5 lg:px-3 py-1.5 rounded-full font-label font-semibold text-[12px] leading-4 transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-white'
                        : 'text-light-on-surface-variant hover:text-navy'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-tab"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-full bg-navy shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Subtle MCP Log button with pulsing counter dot */}
            <button
              type="button"
              onClick={onOpenMcp}
              aria-label={`Open simulated Swiggy Food MCP call log (${mcpCount} calls)`}
              className="inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-full bg-navy text-white hover:bg-navy-soft transition-colors duration-150 font-label font-semibold text-[12px] leading-4 shadow-xs cursor-pointer whitespace-nowrap"
            >
              <span className="relative flex items-center justify-center w-2 h-2 shrink-0">
                <span
                  key={mcpPulseKey}
                  className="absolute inline-flex h-full w-full rounded-full bg-brand-orange animate-pulse-ring"
                />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange" />
              </span>
              <Terminal className="w-3.5 h-3.5 text-peach-strong shrink-0" />
              <span className="hidden sm:inline">MCP Log</span>
              <span className="tabular-nums px-1.5 py-0.2 rounded-full bg-white/15 text-[11px] leading-4">
                {mcpCount}
              </span>
            </button>
          </div>
        </div>

        {/* Compact location sub-bar on mobile / laptop (<2xl) */}
        <div className="2xl:hidden bg-white/95 border-t border-light-outline-variant/80 px-4 py-1.5 flex items-center justify-between gap-2 text-[12px]">
          <div className="max-w-[1200px] mx-auto w-full flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-light-primary shrink-0" />
              <span className="font-headline font-semibold text-navy truncate">
                {POOL_CONFIG.campusLocation} · {POOL_CONFIG.slotLabel}
              </span>
            </div>
            <span className="xl:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label font-semibold text-[11px] shrink-0">
              <BadgeCheck className="w-3 h-3" />
              Verified
            </span>
          </div>
        </div>
      </header>

      {/* Mobile (<768px) compact floating bottom pill switcher */}
      <nav
        aria-label="Mobile demo stage switcher"
        className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-20px)] max-w-[368px]"
      >
        <div
          role="tablist"
          className="flex items-center justify-between bg-navy/95 backdrop-blur-md p-1 rounded-full shadow-[var(--shadow-float)] border border-white/10 gap-0.5"
        >
          {DEMO_TABS.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(tab.id)}
                className={`relative flex-1 py-2 px-1.5 rounded-full font-label font-semibold text-[11px] leading-4 text-center transition-colors cursor-pointer whitespace-nowrap ${
                  isActive ? 'text-navy' : 'text-white/75'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-active-tab"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-brand-orange shadow-xs"
                  />
                )}
                <span className="relative z-10">{tab.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
