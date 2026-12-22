import { useState } from 'react'
import { motion } from 'motion/react'
import {
  Check,
  Flame,
  Bike,
  PackageCheck,
  MapPin,
  Star,
  FastForward,
  RotateCcw,
  Leaf,
  Wallet,
  UtensilsCrossed,
} from 'lucide-react'
import {
  POOL_CONFIG,
  RATING_TAGS,
  TIMELINE_STAGES,
  UPCOMING_POOLS,
  getTierState,
} from '../data/poolData.js'

const STAGE_ICONS = [Check, Flame, Bike, PackageCheck]

/** Crisp minimal inline SVG mock QR pass for gate pickup */
function MockQrPass({ code }) {
  return (
    <svg
      viewBox="0 0 88 88"
      className="w-[82px] h-[82px] rounded-lg bg-white p-1.5 shrink-0"
      role="img"
      aria-label={`Mock pickup QR pass for code ${code}`}
    >
      {/* Finder squares */}
      <rect x="4" y="4" width="22" height="22" rx="3" fill="#1C1F2E" />
      <rect x="8" y="8" width="14" height="14" rx="1.5" fill="#FFFFFF" />
      <rect x="11" y="11" width="8" height="8" rx="1" fill="#FC8019" />

      <rect x="62" y="4" width="22" height="22" rx="3" fill="#1C1F2E" />
      <rect x="66" y="8" width="14" height="14" rx="1.5" fill="#FFFFFF" />
      <rect x="69" y="11" width="8" height="8" rx="1" fill="#1C1F2E" />

      <rect x="4" y="62" width="22" height="22" rx="3" fill="#1C1F2E" />
      <rect x="8" y="66" width="14" height="14" rx="1.5" fill="#FFFFFF" />
      <rect x="11" y="69" width="8" height="8" rx="1" fill="#1C1F2E" />

      {/* Deterministic QR modules */}
      {[
        [34, 6], [42, 6], [50, 6], [34, 14], [46, 14], [54, 14],
        [34, 22], [38, 22], [50, 22],
        [6, 34], [14, 34], [22, 34], [30, 34], [38, 34], [46, 34], [58, 34], [66, 34], [78, 34],
        [10, 42], [18, 42], [34, 42], [42, 42], [54, 42], [62, 42], [74, 42],
        [6, 50], [22, 50], [30, 50], [46, 50], [50, 50], [66, 50], [78, 50],
        [34, 58], [42, 58], [58, 58], [66, 58], [74, 58],
        [34, 66], [46, 66], [54, 66], [66, 66], [78, 66],
        [38, 74], [46, 74], [58, 74], [70, 74], [78, 74],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="6"
          height="6"
          rx="1"
          fill={i % 7 === 0 ? '#FC8019' : '#1C1F2E'}
        />
      ))}
    </svg>
  )
}

export default function GateDropScreen({
  joinedCount,
  stageIndex,
  onAdvanceStage,
  onResetStage,
  onViewPools,
}) {
  const [rating, setRating] = useState(0)
  const [selectedTags, setSelectedTags] = useState([])
  const [thumbFailed, setThumbFailed] = useState(false)
  const [previewFailed, setPreviewFailed] = useState(false)

  const tier = getTierState(joinedCount)
  const displayCount = tier.isCancelled ? 82 : joinedCount
  const displayPrice = tier.isCancelled ? 79 : tier.price
  const perPlateSavings = POOL_CONFIG.normalAllInPrice - displayPrice
  const totalSavings = displayCount * perPlateSavings
  const roundedSavings =
    totalSavings >= 10000
      ? `~₹${Math.floor(totalSavings / 500) * 500}`
      : `~₹${totalSavings.toLocaleString('en-IN')}`

  const nextPool = UPCOMING_POOLS[0]
  const atFinalStage = stageIndex >= TIMELINE_STAGES.length - 1

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6 pt-5 md:pt-8 pb-28 md:pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column (7 cols): Order Header + 4-Stage Timeline + Pool Impact Strip */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-success text-white font-label font-semibold text-[12px] tabular-nums">
                  Paid ₹{displayPrice} via UPI
                </span>
                <span className="font-mono text-[12px] font-semibold text-light-on-surface-variant tabular-nums">
                  Order #{POOL_CONFIG.orderId}
                </span>
              </div>
              <h1 className="font-headline font-extrabold text-[24px] md:text-[30px] leading-tight text-navy">
                {POOL_CONFIG.dishName} · Batch Tracker
              </h1>
            </div>

            {thumbFailed ? (
              <div className="w-20 h-14 rounded-xl bg-navy flex items-center justify-center shrink-0">
                <UtensilsCrossed className="w-5 h-5 text-brand-orange" />
              </div>
            ) : (
              <img
                src={POOL_CONFIG.heroImage}
                alt={POOL_CONFIG.dishName}
                className="w-20 h-14 object-cover rounded-xl border border-light-outline-variant shrink-0"
                onError={() => setThumbFailed(true)}
              />
            )}
          </div>

          {/* 4-Stage Vertical Live Status Timeline */}
          <article className="bg-white border border-light-outline-variant rounded-2xl p-5 md:p-6 shadow-[var(--shadow-card)] flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-4">
              <div>
                <h2 className="font-headline font-bold text-[18px] text-navy">
                  Live Batch Status
                </h2>
                <p className="text-[12px] text-light-on-surface-variant tabular-nums">
                  Drop window: {POOL_CONFIG.pickupWindow} · {displayCount} paid
                  plates
                </p>
              </div>
              <div className="flex items-center gap-2">
                {atFinalStage ? (
                  <button
                    type="button"
                    onClick={onResetStage}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container hover:bg-peach-tint text-navy font-label font-semibold text-[12px] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-light-primary" />
                    Reset Stages
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onAdvanceStage}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy hover:bg-navy-soft text-white font-label font-semibold text-[12px] transition-colors cursor-pointer shadow-xs"
                  >
                    <FastForward className="w-3.5 h-3.5 text-brand-orange" />
                    Advance Stage
                  </button>
                )}
              </div>
            </div>

            <ol className="flex flex-col gap-3">
              {TIMELINE_STAGES.map((stage, idx) => {
                const Icon = STAGE_ICONS[idx]
                const isCompleted = idx < stageIndex
                const isActive = idx === stageIndex

                return (
                  <motion.li
                    key={stage.id}
                    layout
                    transition={{ duration: 0.25 }}
                    className={`flex items-start gap-3.5 p-4 rounded-xl border transition-colors ${
                      isCompleted
                        ? 'bg-success border-success text-white'
                        : isActive
                          ? 'bg-brand-orange border-2 border-brand-orange text-navy shadow-[0_6px_18px_rgba(252,128,25,0.25)]'
                          : 'bg-light-surface-container-low border-light-outline-variant text-navy'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isCompleted
                          ? 'bg-white text-success'
                          : isActive
                            ? 'bg-navy text-white'
                            : 'bg-light-surface-container-high text-light-on-surface-variant'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-headline font-bold text-[15px] leading-snug">
                          {stage.step}. {stage.title}
                        </h3>
                        <span
                          className={`px-2 py-0.5 rounded-full font-label font-semibold text-[11px] shrink-0 ${
                            isCompleted
                              ? 'bg-white/20 text-white'
                              : isActive
                                ? 'bg-navy text-white'
                                : 'text-light-on-surface-variant'
                          }`}
                        >
                          {isCompleted
                            ? 'Completed'
                            : isActive
                              ? 'Active now'
                              : stage.eta}
                        </span>
                      </div>
                      <p
                        className={`text-[13px] leading-snug ${
                          isCompleted
                            ? 'text-white/90'
                            : isActive
                              ? 'text-navy/85'
                              : 'text-light-on-surface-variant'
                        }`}
                      >
                        {idx === 0
                          ? `Tier locked at ₹${displayPrice} per plate (${displayCount} paid orders).`
                          : stage.subtitle}
                      </p>
                    </div>
                  </motion.li>
                )
              })}
            </ol>
          </article>

          {/* Pool Impact Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-success-container border border-success/20 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-success text-white flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <p className="font-headline font-extrabold text-[17px] text-on-success-container tabular-nums">
                  {roundedSavings}+ saved
                </p>
                <p className="text-[12px] text-on-success-container/80 leading-snug">
                  Student savings in this single pool
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-peach-tint border border-brand-orange/25 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-orange text-navy flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <p className="font-headline font-extrabold text-[17px] text-navy tabular-nums">
                  1 wave vs ~{displayCount} trips
                </p>
                <p className="text-[12px] text-on-peach/80 leading-snug">
                  1 planned rider wave replaces solo runs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Sticky Pickup Code + QR + Rate + Next Preview */}
        <aside className="lg:col-span-5 lg:sticky lg:top-[88px] flex flex-col gap-4">
          {/* Prominent Pickup Code Card */}
          <article className="bg-navy text-white rounded-2xl p-5 md:p-6 shadow-[var(--shadow-action)] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label font-bold text-[11px] text-peach-strong uppercase tracking-wider">
                Gate Pickup Code
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-navy-soft text-white font-label font-semibold text-[11px] tabular-nums border border-white/10">
                {POOL_CONFIG.pickupWindow}
              </span>
            </div>

            <div className="rounded-xl bg-navy-soft border border-white/10 p-4 flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="font-mono font-bold text-[34px] md:text-[38px] leading-none tracking-[0.14em] text-brand-orange tabular-nums">
                  {POOL_CONFIG.pickupCode}
                </span>
                <span className="text-[12px] text-white/75 mt-1.5 leading-snug">
                  Show code or scan pass at the crate
                </span>
              </div>
              <MockQrPass code={POOL_CONFIG.pickupCode} />
            </div>

            <div className="flex items-start gap-2.5 pt-0.5">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5">
                <span className="font-headline font-semibold text-[14px] text-white">
                  {POOL_CONFIG.pickupPost}
                </span>
                <span className="text-[12px] text-peach-tint/90 leading-snug">
                  {POOL_CONFIG.pickupDirections}
                </span>
              </div>
            </div>
          </article>

          {/* Interactive 5-Star Rating Card with Tags */}
          <article className="bg-white border border-light-outline-variant rounded-2xl p-5 shadow-[var(--shadow-card)] flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-headline font-bold text-[16px] text-navy">
                  Rate this pool
                </h2>
                <p className="text-[12px] text-light-on-surface-variant">
                  {rating > 0
                    ? `Rated ${rating}/5 — thanks for ranking this kitchen!`
                    : 'Tap after pickup to help rank kitchens'}
                </p>
              </div>
              <div
                className="flex items-center gap-0.5"
                role="group"
                aria-label="Rate this pool out of 5 stars"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= rating
                  return (
                    <button
                      key={star}
                      type="button"
                      aria-label={`${star} star${star > 1 ? 's' : ''}`}
                      onClick={() => setRating(star)}
                      className="p-1 cursor-pointer transition-transform active:scale-90"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          active
                            ? 'text-brand-orange fill-brand-orange'
                            : 'text-light-outline hover:text-brand-orange/60'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {RATING_TAGS.map((tag) => {
                const selected = selectedTags.includes(tag)
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-2.5 py-1 rounded-full font-label font-semibold text-[11px] border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-brand-orange border-brand-orange text-navy'
                        : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant hover:border-brand-orange/60'
                    }`}
                  >
                    {tag}
                  </button>
                )
              })}
            </div>
          </article>

          {/* Next Friday's Preview Teaser */}
          <article className="bg-white border border-light-outline-variant rounded-2xl p-4 shadow-[var(--shadow-card)] flex items-center gap-3.5">
            {previewFailed ? (
              <div className="w-20 h-16 rounded-xl bg-amber-600/20 flex items-center justify-center shrink-0">
                <UtensilsCrossed className="w-5 h-5 text-amber-700" />
              </div>
            ) : (
              <img
                src={nextPool.image}
                alt={nextPool.title}
                className="w-20 h-16 object-cover rounded-xl shrink-0 border border-light-outline-variant"
                onError={() => setPreviewFailed(true)}
              />
            )}
            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
              <span className="font-label font-bold text-[10px] text-light-primary uppercase tracking-wider">
                Next Friday’s preview
              </span>
              <h3 className="font-headline font-bold text-[15px] text-navy truncate">
                {nextPool.title}
              </h3>
              <p className="text-[12px] text-light-on-surface-variant truncate tabular-nums">
                Starts ₹69 at 60 joins · Fri 1:00 pm
              </p>
            </div>
            <button
              type="button"
              onClick={onViewPools}
              className="px-3 py-1.5 rounded-full bg-brand-orange hover:bg-light-primary text-navy hover:text-white font-label font-semibold text-[12px] transition-colors cursor-pointer shrink-0"
            >
              View pools
            </button>
          </article>
        </aside>
      </div>
    </div>
  )
}
