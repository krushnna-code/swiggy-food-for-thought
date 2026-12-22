import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  X,
  Terminal,
  Trash2,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Server,
} from 'lucide-react'

const TOOL_COLORS = {
  search_menu: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
  get_restaurant_menu: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
  update_food_cart: 'bg-orange-500/15 text-orange-300 border-orange-400/25',
  get_payment_options: 'bg-violet-500/15 text-violet-300 border-violet-400/25',
  confirm_order: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
  place_food_order: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
  track_food_order: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
  get_food_delivery_status: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
}

function LogItem({ entry }) {
  const [expanded, setExpanded] = useState(entry.defaultExpanded ?? false)
  const badgeStyle =
    TOOL_COLORS[entry.tool] || 'bg-white/10 text-white/80 border-white/20'

  return (
    <div className="rounded-xl bg-navy-soft/85 border border-white/10 overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full text-left px-3.5 py-3 flex items-start gap-2.5 hover:bg-white/5 transition-colors cursor-pointer"
      >
        <span className="mt-0.5 text-white/50 shrink-0">
          {expanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md border ${badgeStyle}`}
            >
              {entry.tool}
            </span>
            <span className="font-mono text-[11px] text-white/45 tabular-nums ml-auto">
              {entry.timestamp}
            </span>
          </div>
          <p className="mt-1.5 text-[12px] text-white/80 leading-snug">
            {entry.summary}
          </p>
          {entry.meta && (
            <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
              <CheckCircle2 className="w-3 h-3 shrink-0" />
              <span>{entry.meta}</span>
            </div>
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/10"
          >
            <pre className="p-3.5 bg-[#121521] text-[11px] leading-relaxed font-mono text-peach-tint/90 overflow-x-auto whitespace-pre-wrap break-words">
              {JSON.stringify(entry.payload, null, 2)}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function McpLogDrawer({ open, onClose, logs, onClear }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-40 flex justify-end items-end md:items-stretch">
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close MCP Log drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/55 backdrop-blur-[2px] cursor-pointer"
          />

          {/* Slide-over on desktop / bottom sheet on mobile */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Simulated Swiggy Food MCP Call Log"
            initial={{ y: '100%', x: 0 }}
            animate={{ y: 0, x: 0 }}
            exit={{ y: '100%', x: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full md:max-w-[460px] h-[82vh] md:h-full bg-navy text-white rounded-t-3xl md:rounded-t-none md:rounded-l-2xl shadow-2xl border-t md:border-t-0 md:border-l border-white/10 flex flex-col overflow-hidden"
          >
            {/* Mobile grabber handle */}
            <div className="md:hidden pt-2.5 pb-1 flex justify-center">
              <div className="w-10 h-1 rounded-full bg-white/25" />
            </div>

            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-orange text-navy font-mono font-bold text-[11px] tracking-wide">
                    <Terminal className="w-3 h-3" />
                    SIMULATED · Swiggy Food MCP
                  </span>
                  <span className="text-[11px] font-mono text-white/50 tabular-nums">
                    {logs.length} {logs.length === 1 ? 'event' : 'events'}
                  </span>
                </div>
                <p className="text-[12px] text-white/65 leading-relaxed">
                  Core ordering = Swiggy Food MCP (
                  <code className="font-mono text-peach-strong">
                    POST mcp.swiggy.com/food
                  </code>
                  , 20 tools) · Pooling logic = Campus Pool web app
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Architecture chip bar */}
            <div className="px-5 py-2.5 bg-[#151824] border-b border-white/10 flex items-center justify-between gap-2 text-[11px] text-white/65">
              <div className="flex items-center gap-1.5 truncate">
                <Server className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">
                  Mock transport · zero live OAuth or payment calls
                </span>
              </div>
              <button
                type="button"
                onClick={onClear}
                disabled={logs.length === 0}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-white font-medium cursor-pointer shrink-0"
              >
                <Trash2 className="w-3 h-3" />
                Clear log
              </button>
            </div>

            {/* Log entries */}
            <div className="flex-1 overflow-y-auto mcp-scroll p-4 flex flex-col gap-2.5">
              {logs.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-12 text-white/50">
                  <Terminal className="w-8 h-8 mb-3 opacity-40" />
                  <p className="font-headline font-semibold text-[14px] text-white/75">
                    Log cleared
                  </p>
                  <p className="text-[12px] mt-1">
                    Interact with the pool, switch to Cutoff &amp; Pay, or advance Gate Drop to watch simulated MCP calls stream in.
                  </p>
                </div>
              ) : (
                logs.map((entry) => <LogItem key={entry.id} entry={entry} />)
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
