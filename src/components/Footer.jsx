import { RotateCcw } from 'lucide-react'

export default function Footer({ onReplayIntro }) {
  return (
    <footer className="border-t border-light-outline-variant bg-white/80 mb-20 md:mb-0">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-light-on-surface-variant">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-headline font-bold text-navy">
            Swiggy Campus Pool
          </span>
          <span>·</span>
          <span>Team Swiggo · Food for Thought 2.0</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">
            Frontend-only prototype (simulated Swiggy Food MCP)
          </span>
        </div>

        <button
          type="button"
          onClick={onReplayIntro}
          aria-label="Replay Intro"
          title="Replay Intro"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-surface-container-low hover:bg-peach-tint border border-light-outline-variant text-light-on-surface-variant hover:text-navy font-label font-semibold text-[11px] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay Intro</span>
        </button>
      </div>
    </footer>
  )
}
