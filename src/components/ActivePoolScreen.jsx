import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Clock,
  Store,
  Users,
  Check,
  ChevronDown,
  Share2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Plus,
  RotateCcw,
  TrendingDown,
  UtensilsCrossed,
  Flame,
  Info,
} from 'lucide-react'
import {
  POOL_CONFIG,
  POOL_RULES,
  UPCOMING_POOLS,
  formatCountdown,
  getTierState,
} from '../data/poolData.js'

function DishImage({ src, alt, className, fallbackBg = '#1C1F2E' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`${className} flex flex-col items-center justify-center text-white/90 select-none`}
        style={{
          background: `linear-gradient(135deg, ${fallbackBg} 0%, #FC8019 160%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-8 h-8 mb-1.5 opacity-85" />
        <span className="font-headline font-bold text-[12px] opacity-90 px-2 text-center">
          {alt}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export default function ActivePoolScreen({
  joinedCount,
  isJoined,
  countdownSeconds,
  onToggleJoin,
  onAdjustCount,
  onResetCount,
  onShare,
  onGoToCheckout,
  onOpenLaunchpad,
}) {
  const [openRuleId, setOpenRuleId] = useState('below-20')
  const [heroFailed, setHeroFailed] = useState(false)

  const tier = getTierState(joinedCount)
  const progressMax = 100
  const visualProgress = Math.min(100, (Math.min(joinedCount, 80) / 80) * 100)
  // Scale progress track to 80 as primary unlock goal, with ticks at 20 (25%), 40 (50%), 80 (100%)
  const barWidth = Math.min(progressMax, Math.max(0, visualProgress))

  const priceDisplay = tier.price !== null ? `₹${tier.price}` : 'Locks at 20+'
  const joinCtaLabel = isJoined
    ? 'Joined ✓ · Tap to leave'
    : tier.isCancelled
      ? 'Join pool — locks at 20+'
      : tier.activeTier?.level === 3
        ? `Join pool — ₹${tier.price} locked`
        : `Join pool — ₹${tier.price} or less`

  const counterSubtext = tier.isCancelled
    ? `${20 - joinedCount} more to unlock ₹119`
    : tier.isWaitlisted
      ? 'Max 120 reached · waitlist open for next slot'
      : tier.nextTier
        ? `${tier.remainingToNext} more to unlock ₹${tier.nextTier.price}`
        : `Tier 3 unlocked! ${Math.max(0, POOL_CONFIG.maxCapacity - joinedCount)} plates left`

  return (
    <>
      <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6 pt-5 md:pt-8 pb-36 md:pb-12 flex flex-col gap-8 md:gap-10">
        {/* Balanced 12-column grid (7 left / 5 right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN (7 cols): Hero, Title, Price Ladder, 3-Step Strip, Rules */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* 16:9 Hero Card */}
            <div className="relative rounded-2xl overflow-hidden border border-light-outline-variant bg-navy shadow-[var(--shadow-card)]">
              <div className="relative aspect-video w-full overflow-hidden bg-navy">
                {heroFailed ? (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center text-white"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 40%, #FC8019 0%, #7C2D12 50%, #1C1F2E 100%)',
                    }}
                  >
                    <Flame className="w-12 h-12 text-peach-tint mb-2 opacity-90" />
                    <span className="font-headline font-extrabold text-xl">
                      {POOL_CONFIG.dishName}
                    </span>
                    <span className="text-sm text-white/75 mt-0.5">
                      Fresh batch · Dum cooked in copper handi
                    </span>
                  </div>
                ) : (
                  <img
                    src={POOL_CONFIG.heroImage}
                    alt="Steaming Hyderabadi Chicken Dum Biryani served in a matte dark ceramic handi with raita and salan"
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                    onError={() => setHeroFailed(true)}
                  />
                )}

                {/* Subtle top scrim for countdown readability */}
                <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-navy/55 to-transparent pointer-events-none" />

                {/* Top-Left Live Ticking Countdown Badge */}
                <div className="absolute top-3.5 left-3.5 md:top-4 md:left-4">
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy/95 backdrop-blur-sm text-white shadow-[var(--shadow-badge)] border border-white/10"
                  >
                    <Clock className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                    <span className="font-label font-semibold text-[12px] tracking-wide tabular-nums">
                      Cutoff in {formatCountdown(countdownSeconds)}
                    </span>
                  </span>
                </div>

                {/* Live tier overlay chip top-right */}
                <div className="absolute top-3.5 right-3.5 md:top-4 md:right-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label font-bold text-[12px] shadow-[var(--shadow-badge)] ${
                      tier.isCancelled
                        ? 'bg-warning-container text-warning'
                        : tier.activeTier?.level === 3
                          ? 'bg-success text-white'
                          : 'bg-brand-orange text-navy'
                    }`}
                  >
                    {tier.isCancelled
                      ? 'Needs 20+'
                      : `${tier.activeTier.label} · -${tier.discountPct}%`}
                  </span>
                </div>
              </div>

              {/* Bottom Kitchen & Rating Overlay Strip */}
              <div className="bg-navy px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-white">
                <div className="flex items-center gap-2 min-w-0">
                  <Store className="w-4 h-4 text-brand-orange shrink-0" />
                  <span className="font-headline font-semibold text-[13px] md:text-[14px] truncate">
                    {POOL_CONFIG.kitchenName} · {POOL_CONFIG.kitchenDistance} ·{' '}
                    <span className="tabular-nums">
                      {POOL_CONFIG.kitchenRating} ★
                    </span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-navy-soft text-white/95 font-label font-semibold text-[11px] border border-white/10 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  {POOL_CONFIG.kitchenBadge}
                </span>
              </div>
            </div>

            {/* Dish Title + Social Proof Pill */}
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <h1 className="font-display font-extrabold text-[28px] md:text-[38px] leading-[1.12] tracking-[-0.02em] text-navy text-balance">
                  {POOL_CONFIG.dishName}
                </h1>
                <span className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-orange text-navy font-label font-semibold text-[12px] leading-tight shadow-xs shrink-0">
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span>{POOL_CONFIG.socialProof}</span>
                </span>
              </div>
              <p className="font-body text-[15px] md:text-[16px] leading-relaxed text-light-on-surface-variant text-pretty">
                {POOL_CONFIG.dishDescription}
              </p>
            </div>

            {/* Horizontal 3-Tier Price Ladder (Connected Milestone Nodes) */}
            <article className="bg-white border border-light-outline-variant rounded-2xl p-5 md:p-6 shadow-[var(--shadow-card)] flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-headline font-bold text-[18px] text-navy leading-6">
                    Pooled Price Ladder
                  </h2>
                  <p className="font-body text-[13px] md:text-[14px] text-light-on-surface-variant mt-0.5">
                    Volume unlocks lower prices for everyone — no coupons needed
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-peach-tint text-on-peach font-label font-semibold text-[11px] tabular-nums">
                  Menu ₹{POOL_CONFIG.menuPrice} · Normal all-in ₹{POOL_CONFIG.normalAllInPrice}
                </span>
              </div>

              {/* Connected Milestone Track */}
              <div className="relative">
                {/* Connecting horizontal line behind nodes (sm+) */}
                <div className="hidden sm:block absolute top-[22px] left-[16%] right-[16%] h-[3px] bg-light-outline-variant rounded-full z-0">
                  <motion.div
                    className="h-full bg-success rounded-full origin-left"
                    initial={false}
                    animate={{
                      scaleX:
                        joinedCount >= 80
                          ? 1
                          : joinedCount >= 40
                            ? 0.5
                            : 0,
                    }}
                    transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative z-10">
                  {POOL_CONFIG.tiers.map((t) => {
                    const isCurrent = tier.activeTier?.level === t.level
                    const isUnlocked =
                      tier.activeTier !== null && tier.activeTier.level > t.level
                    const isLocked = !isCurrent && !isUnlocked

                    return (
                      <motion.div
                        key={t.id}
                        layout
                        transition={{ duration: 0.25 }}
                        className={`rounded-xl p-4 flex flex-col gap-2 transition-colors duration-200 ${
                          isCurrent
                            ? 'bg-brand-orange border-2 border-brand-orange text-navy shadow-[0_6px_18px_rgba(252,128,25,0.28)]'
                            : isUnlocked
                              ? 'bg-success border border-success text-white'
                              : 'bg-light-surface-container-low border border-dashed border-light-outline text-navy'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="font-label font-semibold text-[12px] tabular-nums">
                            {t.minJoins} students
                          </span>
                          <span
                            className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full font-label font-bold text-[11px] leading-tight shrink-0 ${
                              isCurrent
                                ? 'bg-navy text-white'
                                : isUnlocked
                                  ? 'bg-white text-success'
                                  : 'bg-light-surface-container-high text-light-on-surface-variant'
                            }`}
                          >
                            {isUnlocked && <Check className="w-3 h-3" />}
                            {isCurrent
                              ? 'Current'
                              : isUnlocked
                                ? 'Unlocked'
                                : 'Next tier'}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-headline font-extrabold text-[24px] leading-7 tabular-nums">
                            ₹{t.price}
                          </span>
                          <span
                            className={`font-label font-bold text-[12px] tabular-nums ${
                              isLocked ? 'text-success' : 'opacity-90'
                            }`}
                          >
                            -{t.discountPct}%
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-medium tabular-nums ${
                            isLocked
                              ? 'text-light-on-surface-variant'
                              : isCurrent
                                ? 'text-navy/80'
                                : 'text-white/85'
                          }`}
                        >
                          {isCurrent
                            ? `Active · save ₹${POOL_CONFIG.normalAllInPrice - t.price}`
                            : isUnlocked
                              ? 'Milestone passed'
                              : `${Math.max(0, t.minJoins - joinedCount)} more joins`}
                        </span>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2 text-[12px] text-light-on-surface-variant pt-1 border-t border-light-outline-variant/70">
                <Info className="w-3.5 h-3.5 text-light-primary shrink-0" />
                <span>
                  Max capacity: {POOL_CONFIG.maxCapacity} plates/slot · Tiers set
                  from kitchen cost
                </span>
              </div>
            </article>

            {/* Compact 3-Step Explainer Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white border border-light-outline-variant rounded-2xl p-4 shadow-[var(--shadow-card)]">
              {[
                { num: 1, text: 'Join free until cutoff' },
                { num: 2, text: 'Price locks at cutoff' },
                { num: 3, text: 'Pay only after lock (cooked to paid count)' },
              ].map((item, idx) => (
                <div
                  key={item.num}
                  className="flex items-center sm:items-start gap-2.5 relative"
                >
                  <span className="w-6 h-6 rounded-full bg-brand-orange text-navy font-headline font-bold text-[12px] flex items-center justify-center shrink-0 tabular-nums">
                    {item.num}
                  </span>
                  <p className="font-body text-[13px] md:text-[14px] text-navy leading-snug flex-1">
                    {item.text}
                  </p>
                  {idx < 2 && (
                    <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-light-outline shrink-0 mt-1" />
                  )}
                </div>
              ))}
            </div>

            {/* Expandable Edge Cases & Pool Rules Accordion */}
            <section
              aria-labelledby="rules-heading"
              className="bg-white border border-light-outline-variant rounded-2xl overflow-hidden shadow-[var(--shadow-card)]"
            >
              <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between gap-2">
                <div>
                  <h2
                    id="rules-heading"
                    className="font-headline font-bold text-[16px] text-navy"
                  >
                    Edge Cases &amp; Pool Rules
                  </h2>
                  <p className="text-[12px] text-light-on-surface-variant">
                    Why advance pooling is zero-risk for students and kitchens
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label font-semibold text-[11px] shrink-0">
                  4 safeguards
                </span>
              </div>

              <div className="divide-y divide-light-outline-variant">
                {POOL_RULES.map((rule) => {
                  const isOpen = openRuleId === rule.id
                  return (
                    <div key={rule.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenRuleId((prev) => (prev === rule.id ? null : rule.id))
                        }
                        className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low transition-colors cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
                          <span className="font-headline font-semibold text-[14px] text-navy">
                            {rule.title}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-peach-tint text-on-peach font-label font-semibold text-[11px] shrink-0">
                            {rule.tag}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-light-on-surface-variant shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-light-primary' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-4 text-[13px] md:text-[14px] text-light-on-surface-variant leading-relaxed">
                              {rule.summary}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN (5 cols): Sticky Action & Price Truth Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[88px] flex flex-col gap-4">
            <article className="bg-white border border-light-outline-variant rounded-2xl p-5 md:p-6 shadow-[var(--shadow-action)] flex flex-col gap-5">
              {/* Live Counter & Progress Bar with 20 / 40 / 80 ticks */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="relative flex w-2.5 h-2.5 shrink-0">
                      <span
                        className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-pulse-ring ${
                          tier.isCancelled ? 'bg-warning' : 'bg-success'
                        }`}
                      />
                      <span
                        className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                          tier.isCancelled ? 'bg-warning' : 'bg-success'
                        }`}
                      />
                    </span>
                    <motion.span
                      key={joinedCount}
                      initial={{ y: -3, opacity: 0.7 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.18 }}
                      className="font-headline font-extrabold text-[28px] leading-none text-navy tabular-nums"
                    >
                      {joinedCount} joined
                    </motion.span>
                  </div>
                  <span
                    className={`font-label font-semibold text-[12px] tabular-nums ${
                      tier.isCancelled
                        ? 'text-warning'
                        : tier.activeTier?.level === 3
                          ? 'text-success'
                          : 'text-light-primary'
                    }`}
                  >
                    {counterSubtext}
                  </span>
                </div>

                {/* Progress Bar with 20 / 40 / 80 tick marks */}
                <div className="relative pt-1 pb-5">
                  <div className="relative w-full h-3 bg-light-surface-container rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full origin-left ${
                        tier.isCancelled
                          ? 'bg-warning'
                          : tier.activeTier?.level === 3
                            ? 'bg-success'
                            : 'bg-brand-orange'
                      }`}
                      initial={false}
                      animate={{ scaleX: barWidth / 100 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.2, 0, 0, 1],
                      }}
                    />
                  </div>

                  {/* Tick marks at 20 (25%), 40 (50%), 80 (100%) */}
                  {[
                    { value: 20, pos: 25, label: '20' },
                    { value: 40, pos: 50, label: '40' },
                    { value: 80, pos: 100, label: '80' },
                  ].map((tick) => {
                    const reached = joinedCount >= tick.value
                    return (
                      <div
                        key={tick.value}
                        style={{ left: `${tick.pos}%` }}
                        className={`absolute top-0.5 flex flex-col items-center ${
                          tick.pos === 100 ? '-translate-x-full' : '-translate-x-1/2'
                        }`}
                      >
                        <span
                          className={`w-[2px] h-4 rounded-full ${
                            reached ? 'bg-navy/50' : 'bg-light-outline'
                          }`}
                        />
                        <span
                          className={`mt-1 text-[11px] font-label font-semibold tabular-nums ${
                            reached ? 'text-navy' : 'text-light-on-surface-variant'
                          }`}
                        >
                          {tick.label}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {/* Subtle Demo Controls Strip */}
                <div className="flex flex-wrap items-center gap-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-2">
                  <span className="text-[11px] font-label font-semibold text-light-on-surface-variant px-1.5">
                    Demo:
                  </span>
                  <button
                    type="button"
                    onClick={() => onAdjustCount(10)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-peach-tint border border-light-outline text-navy font-label font-semibold text-[11px] transition-colors cursor-pointer tabular-nums"
                  >
                    <Plus className="w-3 h-3 text-light-primary" />
                    10 join
                  </button>
                  <button
                    type="button"
                    onClick={() => onAdjustCount(25)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-peach-tint border border-light-outline text-navy font-label font-semibold text-[11px] transition-colors cursor-pointer tabular-nums"
                  >
                    <Plus className="w-3 h-3 text-light-primary" />
                    25 join
                  </button>
                  <button
                    type="button"
                    onClick={onResetCount}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-light-surface-container border border-light-outline text-navy font-label font-semibold text-[11px] transition-colors cursor-pointer tabular-nums"
                  >
                    <RotateCcw className="w-3 h-3 text-light-on-surface-variant" />
                    Reset (57)
                  </button>
                  <button
                    type="button"
                    onClick={() => onAdjustCount(15 - joinedCount, true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-warning-container border border-light-outline text-warning font-label font-semibold text-[11px] transition-colors cursor-pointer tabular-nums"
                  >
                    <TrendingDown className="w-3 h-3" />
                    Drop to 15
                  </button>
                </div>
              </div>

              {/* Price Truth 3-Column Comparison Card (stays 3-col on mobile!) */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label font-bold text-[11px] text-light-on-surface-variant uppercase tracking-wider">
                    Price truth per plate
                  </span>
                  {!tier.isCancelled && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label font-bold text-[11px] tabular-nums">
                      Save ₹{tier.savings} ({tier.discountPct}% off)
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 items-stretch">
                  <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-2.5 md:p-3 flex flex-col justify-between gap-1.5">
                    <span className="font-label font-medium text-[11px] text-light-on-surface-variant leading-tight">
                      Restaurant menu
                    </span>
                    <span className="font-headline font-bold text-[17px] md:text-[19px] text-navy tabular-nums">
                      ₹{POOL_CONFIG.menuPrice}
                    </span>
                  </div>

                  <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-2.5 md:p-3 flex flex-col justify-between gap-1.5">
                    <span className="font-label font-medium text-[11px] text-light-on-surface-variant leading-tight">
                      Normal Swiggy all-in
                    </span>
                    <span className="font-headline font-bold text-[17px] md:text-[19px] text-light-on-surface-variant line-through tabular-nums">
                      ₹{POOL_CONFIG.normalAllInPrice}
                    </span>
                  </div>

                  <div
                    className={`rounded-xl p-2.5 md:p-3 flex flex-col justify-between gap-1.5 border ${
                      tier.isCancelled
                        ? 'bg-warning-container border-warning/40 text-warning'
                        : 'bg-brand-orange border-brand-orange text-navy'
                    }`}
                  >
                    <span className="font-label font-semibold text-[11px] leading-tight">
                      Your pool price
                    </span>
                    <div>
                      <span
                        className={`font-headline font-extrabold leading-tight tabular-nums block ${
                          tier.isCancelled
                            ? 'text-[14px] md:text-[15px]'
                            : 'text-[20px] md:text-[23px]'
                        }`}
                      >
                        {priceDisplay}
                      </span>
                      {!tier.isCancelled && (
                        <span className="text-[10px] md:text-[11px] font-semibold text-navy/80 block leading-tight mt-0.5 tabular-nums">
                          {tier.nextTier
                            ? `Drops to ₹${tier.nextTier.price} at ${tier.nextTier.minJoins}`
                            : 'Lowest tier hit'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onToggleJoin}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-headline font-bold text-[15px] transition-all duration-150 cursor-pointer shadow-xs active:scale-[0.99] tabular-nums ${
                    isJoined
                      ? 'bg-success hover:bg-on-success-container text-white'
                      : 'bg-light-primary hover:bg-on-peach text-white'
                  }`}
                >
                  {isJoined && <Check className="w-4 h-4 shrink-0" />}
                  <span>{joinCtaLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={onShare}
                  className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-peach-tint/60 text-navy border border-light-outline px-5 py-3 rounded-xl font-headline font-semibold text-[14px] transition-colors duration-150 cursor-pointer active:scale-[0.99]"
                >
                  <Share2 className="w-4 h-4 text-light-primary shrink-0" />
                  <span>Share to hostel group</span>
                </button>

                <button
                  type="button"
                  onClick={onGoToCheckout}
                  className="w-full inline-flex items-center justify-center gap-1.5 text-[12px] font-label font-semibold text-light-primary hover:text-on-peach py-1 transition-colors cursor-pointer"
                >
                  <span>Preview Cutoff &amp; Pay screen</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <p className="font-label font-medium text-[12px] text-light-on-surface-variant text-center pt-0.5 border-t border-light-outline-variant/70 mt-1">
                  Free to cancel until cutoff · Only paid orders are cooked
                </p>
              </div>
            </article>
          </aside>
        </div>

        {/* BELOW-THE-FOLD: Upcoming Campus Pools + Phase 2 Launchpad */}
        <section
          aria-labelledby="upcoming-pools-heading"
          className="pt-8 border-t border-light-outline-variant flex flex-col gap-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="upcoming-pools-heading"
                className="font-headline font-bold text-[20px] text-navy"
              >
                Upcoming Campus Pools
              </h2>
              <p className="font-body text-[14px] text-light-on-surface-variant">
                Next scheduled drops for {POOL_CONFIG.campusLocation}
              </p>
            </div>
            <span className="text-[12px] font-label font-semibold text-light-primary">
              3 drops queued this weekend
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {UPCOMING_POOLS.map((pool) => (
              <article
                key={pool.id}
                className="bg-white border border-light-outline-variant hover:border-brand-orange rounded-2xl p-3.5 shadow-[var(--shadow-card)] transition-colors flex items-center gap-3.5"
              >
                <DishImage
                  src={pool.image}
                  alt={pool.title}
                  fallbackBg={pool.fallbackColor}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 border border-light-outline-variant"
                />
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-success-container text-on-success-container font-label font-bold text-[10px] uppercase tracking-wide shrink-0">
                      {pool.tag}
                    </span>
                    <span className="text-[11px] text-light-on-surface-variant truncate">
                      {pool.kitchen}
                    </span>
                  </div>
                  <h3 className="font-headline font-bold text-[15px] text-navy truncate">
                    {pool.title}
                  </h3>
                  <p className="text-[12px] text-light-on-surface-variant truncate">
                    {pool.slot}
                  </p>
                  <span className="font-label font-semibold text-[12px] text-light-primary tabular-nums truncate">
                    {pool.meta}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Swiggy Launchpad — Interactive Second Revenue Line Card */}
          <button
            type="button"
            onClick={onOpenLaunchpad}
            className="w-full text-left group rounded-2xl bg-navy text-white p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-action)] border border-transparent hover:border-brand-orange/60 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-brand-orange/20 blur-2xl pointer-events-none group-hover:bg-brand-orange/30 transition-colors" />
            <div className="relative z-10 flex items-start gap-3.5 max-w-2xl">
              <div className="w-10 h-10 rounded-xl bg-brand-orange text-navy flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label font-bold text-[11px] uppercase tracking-wider text-peach-strong">
                    Second Revenue Line · Brand-Funded Trials
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/90 text-[11px] font-semibold">
                    Zero Swiggy subsidy
                  </span>
                </div>
                <h3 className="font-headline font-bold text-[17px] text-white">
                  Swiggy Launchpad — ₹19–₹49 student trial add-ons
                </h3>
                <p className="text-[13px] text-white/75 leading-relaxed">
                  Add brand-funded intro trials to your pool order, share 3-tap
                  feedback, and inspect the live Brand Report funnel (14-day
                  full-price repeat tracking).
                </p>
                <span className="text-[11px] text-white/45 pt-0.5">
                  Brand pilots: Phase 3, Aug–Dec 2027 · Illustrative campaign data
                </span>
              </div>
            </div>
            <div className="relative z-10 flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-brand-orange group-hover:bg-peach-strong text-navy font-headline font-bold text-[13px] transition-colors">
                <span>Explore Launchpad</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </button>
        </section>
      </div>

      {/* Mobile (<768px) Sticky Bottom Primary CTA Bar positioned cleanly above floating pill switcher */}
      <div className="md:hidden fixed bottom-[64px] inset-x-0 z-20 px-3 pb-1 pointer-events-none">
        <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-light-outline-variant rounded-2xl p-2.5 shadow-[0_6px_24px_rgba(28,31,46,0.16)] flex items-center justify-between gap-3">
          <div className="flex flex-col pl-1 shrink-0">
            <span className="text-[10px] font-label font-semibold text-light-on-surface-variant uppercase tracking-wide">
              {joinedCount} joined
            </span>
            <span className="font-headline font-extrabold text-[18px] text-navy leading-tight tabular-nums">
              {priceDisplay}
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleJoin}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-headline font-bold text-[13px] cursor-pointer tabular-nums ${
              isJoined
                ? 'bg-success text-white'
                : 'bg-light-primary text-white'
            }`}
          >
            {isJoined && <Check className="w-4 h-4 shrink-0" />}
            <span className="truncate">{joinCtaLabel}</span>
          </button>
        </div>
      </div>
    </>
  )
}
