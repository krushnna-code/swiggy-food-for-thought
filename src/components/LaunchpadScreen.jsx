import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Rocket,
  PlusCircle,
  CheckCircle2,
  ShoppingCart,
  BarChart3,
  ShoppingBag,
  Users,
  MessageSquareHeart,
  TrendingUp,
  BadgeIndianRupee,
  Repeat2,
  Info,
  ArrowRight,
  Coffee,
  Cookie,
  Flame,
  Check,
} from 'lucide-react'
import {
  LAUNCHPAD_BENCHMARKS,
  LAUNCHPAD_FEEDBACK_QUESTIONS,
  LAUNCHPAD_FUNNEL_BASE,
  LAUNCHPAD_META,
  LAUNCHPAD_STEPS,
  LAUNCHPAD_TRIALS,
  POOL_CONFIG,
} from '../data/poolData.js'

const TRIAL_FALLBACK_ICONS = {
  'trial-cold-brew': Coffee,
  'trial-protein-bar': Cookie,
  'trial-makhana': Flame,
}

function TrialPhoto({ trial }) {
  const [failed, setFailed] = useState(false)
  const FallbackIcon = TRIAL_FALLBACK_ICONS[trial.id] || Rocket

  if (failed || !trial.image) {
    return (
      <div
        className="w-full sm:w-32 h-32 sm:h-28 rounded-xl flex items-center justify-center text-white shrink-0"
        style={{
          background: `linear-gradient(135deg, ${trial.accentFrom}, ${trial.accentTo})`,
        }}
        role="img"
        aria-label={trial.name}
      >
        <FallbackIcon className="w-8 h-8 opacity-90" />
      </div>
    )
  }

  return (
    <img
      src={trial.image}
      alt={trial.name}
      className="w-full sm:w-32 h-40 sm:h-28 object-cover rounded-xl border border-light-outline-variant shrink-0"
      onError={() => setFailed(true)}
    />
  )
}

export default function LaunchpadScreen({
  selectedTrialIds,
  onToggleTrial,
  feedbackSubmitted,
  onSubmitFeedback,
  repeatSimulated,
  onToggleRepeat,
  onGoToCheckout,
}) {
  const [viewMode, setViewMode] = useState('student') // 'student' | 'brand'
  const [answers, setAnswers] = useState(() =>
    LAUNCHPAD_FEEDBACK_QUESTIONS.reduce((acc, q) => {
      acc[q.id] = q.defaultOption
      return acc
    }, {})
  )

  const selectedTrials = LAUNCHPAD_TRIALS.filter((t) =>
    selectedTrialIds.includes(t.id)
  )
  const trialTotal = selectedTrials.reduce((sum, t) => sum + t.trialPrice, 0)

  // Live Brand Report funnel numbers reacting to Student View interactions
  const feedbackCount =
    LAUNCHPAD_FUNNEL_BASE.feedbackBase + (feedbackSubmitted ? 1 : 0)
  const feedbackPct = (
    (feedbackCount / LAUNCHPAD_FUNNEL_BASE.trials) *
    100
  ).toFixed(feedbackSubmitted ? 2 : 0)

  const repeatMin =
    LAUNCHPAD_FUNNEL_BASE.repeatMinBase + (repeatSimulated ? 1 : 0)
  const repeatMax =
    LAUNCHPAD_FUNNEL_BASE.repeatMaxBase + (repeatSimulated ? 1 : 0)
  const repeatMid =
    LAUNCHPAD_FUNNEL_BASE.repeatMidBase + (repeatSimulated ? 1 : 0)
  const repeatRateDisplay = repeatSimulated
    ? `${((repeatMid / LAUNCHPAD_FUNNEL_BASE.trials) * 100).toFixed(2)}% mid (+1 demo)`
    : '3–5%'

  const handleSelectOption = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }))
  }

  const handleFeedbackSubmit = () => {
    onSubmitFeedback(answers)
  }

  return (
    <div className="flex flex-col pb-28 md:pb-12">
      {/* Full-Width Stitch Navy Launchpad Hero Banner */}
      <section
        aria-labelledby="launchpad-banner-heading"
        className="bg-navy text-white border-b border-navy-soft"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-5 md:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-full bg-brand-orange text-navy flex items-center justify-center shrink-0 shadow-sm">
              <Rocket className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  id="launchpad-banner-heading"
                  className="font-headline font-extrabold text-[20px] md:text-[24px] leading-tight text-white text-balance"
                >
                  {viewMode === 'student'
                    ? LAUNCHPAD_META.headline
                    : 'Why Brands Pay; Swiggy Earns'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-success text-white font-label font-semibold text-[11px] shrink-0">
                  {LAUNCHPAD_META.subsidyBadge}
                </span>
              </div>
              <p className="font-body text-[14px] md:text-[15px] text-peach-tint leading-snug text-pretty">
                {viewMode === 'student'
                  ? LAUNCHPAD_META.subtitle
                  : 'Proof of full-price repeat purchase — not just a sample handed out.'}
              </p>
            </div>
          </div>

          {/* Right: Order Pill + Segmented Toggle [Student View] | [Brand Report] */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full bg-brand-orange text-navy font-headline font-bold text-[12px] tabular-nums whitespace-nowrap">
              Rides free with Order #{POOL_CONFIG.orderId}
            </span>

            <div
              role="tablist"
              aria-label="Launchpad view mode"
              className="inline-flex items-center bg-navy-soft border border-white/15 p-1 rounded-full shrink-0"
            >
              {[
                { id: 'student', label: 'Student View', icon: ShoppingBag },
                { id: 'brand', label: 'Brand Report', icon: BarChart3 },
              ].map((opt) => {
                const Icon = opt.icon
                const active = viewMode === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setViewMode(opt.id)}
                    className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-headline font-bold text-[12px] transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-navy' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="launchpad-mode-toggle"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-full bg-white shadow-xs"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
                    <span className="relative z-10">{opt.label}</span>
                    {opt.id === 'brand' &&
                      (feedbackSubmitted || repeatSimulated) && (
                        <span className="relative z-10 w-2 h-2 rounded-full bg-brand-orange" />
                      )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6 pt-6 md:pt-8 flex flex-col gap-6 md:gap-8">
        <AnimatePresence mode="wait">
          {viewMode === 'student' ? (
            <motion.div
              key="launchpad-stitch-student"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
            >
              {/* LEFT COLUMN (7 cols): Stitch Trial Cards List + 4-Step Explainer Strip */}
              <section
                aria-label="Brand-funded campus trials"
                className="lg:col-span-7 flex flex-col gap-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-headline font-bold text-[18px] text-navy">
                    Add a ₹19–₹49 trial to Friday’s drop
                  </h2>
                  <span className="font-label font-semibold text-[12px] text-light-on-surface-variant tabular-nums">
                    3 active campaigns · {POOL_CONFIG.campusLocation}
                  </span>
                </div>

                {/* 3 Horizontal Stitch Trial Cards */}
                <div className="flex flex-col gap-4">
                  {LAUNCHPAD_TRIALS.map((trial) => {
                    const isSelected = selectedTrialIds.includes(trial.id)
                    return (
                      <article
                        key={trial.id}
                        className={`bg-white rounded-2xl p-4 shadow-[var(--shadow-card)] flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-all ${
                          isSelected
                            ? 'border-2 border-brand-orange'
                            : 'border border-light-outline-variant hover:border-brand-orange/70'
                        }`}
                      >
                        <TrialPhoto trial={trial} />

                        <div className="flex-1 w-full min-w-0 flex flex-col gap-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full font-label font-semibold text-[11px] leading-4 ${
                                trial.badgeTone === 'navy'
                                  ? 'bg-navy text-white'
                                  : 'bg-brand-orange text-navy'
                              }`}
                            >
                              {trial.badge}
                            </span>
                            <span className="font-label font-semibold text-[12px] text-light-on-surface-variant">
                              {trial.brand}
                            </span>
                          </div>

                          <h3 className="font-headline font-bold text-[16px] text-navy leading-snug">
                            {trial.name}
                          </h3>

                          <p className="font-body text-[13px] md:text-[14px] text-light-on-surface-variant leading-snug text-pretty">
                            {trial.tagline}
                          </p>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1.5">
                            <div className="flex items-baseline gap-2 tabular-nums">
                              <span className="font-headline font-extrabold text-[22px] text-navy leading-none">
                                ₹{trial.trialPrice}
                              </span>
                              <span className="font-body text-[13px] text-light-on-surface-variant line-through">
                                ₹{trial.retailPrice} MRP
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => onToggleTrial(trial.id, '4. Launchpad')}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-label font-semibold text-[12px] transition-colors cursor-pointer shrink-0 ${
                                isSelected
                                  ? 'bg-success hover:bg-on-success-container text-white'
                                  : 'bg-brand-orange hover:bg-light-primary text-navy hover:text-white'
                              }`}
                            >
                              {isSelected ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Added to drop</span>
                                </>
                              ) : (
                                <>
                                  <PlusCircle className="w-3.5 h-3.5" />
                                  <span>Add for ₹{trial.trialPrice}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>

                {/* Compact 4-Step Launchpad Explainer Strip (Stitch exact structure) */}
                <div className="bg-white border border-light-outline-variant rounded-2xl p-4 shadow-[var(--shadow-card)] grid grid-cols-1 sm:grid-cols-4 gap-3.5">
                  {LAUNCHPAD_STEPS.map((item, idx) => {
                    const isFinal = idx === LAUNCHPAD_STEPS.length - 1
                    return (
                      <div key={item.step} className="flex items-center gap-2.5">
                        <span
                          className={`w-7 h-7 rounded-full font-headline font-bold text-[12px] flex items-center justify-center shrink-0 tabular-nums ${
                            isFinal
                              ? 'bg-success text-white'
                              : 'bg-brand-orange text-navy'
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="font-body text-[13px] text-navy leading-snug">
                          {item.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </section>

              {/* RIGHT COLUMN (5 cols, Sticky): Trial Bag + Quick 3-Tap Feedback + 14-Day Repeat */}
              <aside
                aria-label="Trial add-on summary and feedback"
                className="lg:col-span-5 lg:sticky lg:top-[88px] flex flex-col gap-5"
              >
                {/* Your Trial Add-Ons Summary Card */}
                <article className="bg-white border border-light-outline-variant rounded-2xl p-5 md:p-6 shadow-[var(--shadow-action)] flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <h2 className="font-headline font-bold text-[18px] text-navy">
                        Your Trial Add-Ons
                      </h2>
                      <span className="text-[12px] text-light-on-surface-variant tabular-nums">
                        Attaches to Order #{POOL_CONFIG.orderId} · Fri 1:00 pm
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-navy text-white font-label font-semibold text-[11px] tabular-nums shrink-0">
                      {selectedTrials.length} selected
                    </span>
                  </div>

                  {/* Selected list */}
                  <div className="flex flex-col gap-2.5">
                    {selectedTrials.length === 0 ? (
                      <p className="text-[13px] text-light-on-surface-variant py-1">
                        No trials selected yet — tap <strong>Add</strong> on any
                        card to bundle it with your biryani drop.
                      </p>
                    ) : (
                      selectedTrials.map((trial) => (
                        <div
                          key={trial.id}
                          className="flex items-center justify-between gap-3 text-[14px]"
                        >
                          <span className="text-navy truncate">
                            {trial.shortName}
                          </span>
                          <span className="font-headline font-semibold text-navy tabular-nums shrink-0">
                            ₹{trial.trialPrice}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-light-outline-variant text-[14px]">
                    <span className="text-light-on-surface-variant">
                      Gate wave delivery
                    </span>
                    <span className="font-headline font-semibold text-success tabular-nums">
                      ₹0 (Included)
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 pt-3 border-t border-light-outline-variant">
                    <span className="font-headline font-bold text-[16px] text-navy">
                      Trial Total
                    </span>
                    <span className="font-headline font-extrabold text-[24px] text-navy tabular-nums">
                      ₹{trialTotal}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={onGoToCheckout}
                    className="w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-navy text-white px-5 py-3.5 rounded-xl font-headline font-bold text-[14px] transition-colors cursor-pointer tabular-nums shadow-xs"
                  >
                    <ShoppingCart className="w-4 h-4 shrink-0" />
                    <span>
                      {trialTotal > 0
                        ? `Attach to gate drop — ₹${trialTotal}`
                        : 'Go to Cutoff & Pay checkout'}
                    </span>
                  </button>

                  <p className="text-[12px] text-light-on-surface-variant text-center">
                    Funded by partner brands · Delivered in the same insulated
                    crate
                  </p>
                </article>

                {/* Quick 3-Tap Feedback Card (Stitch exact pill layout) */}
                <article className="bg-white border border-light-outline-variant rounded-2xl p-5 md:p-6 shadow-[var(--shadow-card)] flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline font-bold text-[16px] text-navy">
                      Quick 3-Tap Feedback
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-success text-white font-label font-semibold text-[11px]">
                      Optional
                    </span>
                  </div>

                  <div className="flex flex-col gap-3.5">
                    {LAUNCHPAD_FEEDBACK_QUESTIONS.map((q) => (
                      <div key={q.id} className="flex flex-col gap-1.5">
                        <span className="font-label font-semibold text-[12px] text-navy">
                          {q.prompt}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {q.options.map((option) => {
                            const selected = answers[q.id] === option
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => handleSelectOption(q.id, option)}
                                className={`px-3 py-1.5 rounded-full border font-label font-semibold text-[12px] transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-navy border-navy text-white'
                                    : 'bg-white border-light-outline text-navy hover:border-brand-orange'
                                }`}
                              >
                                {option}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleFeedbackSubmit}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-headline font-bold text-[13px] transition-colors cursor-pointer ${
                      feedbackSubmitted
                        ? 'bg-success text-white'
                        : 'bg-navy hover:bg-navy-soft text-white'
                    }`}
                  >
                    {feedbackSubmitted && <Check className="w-4 h-4 shrink-0" />}
                    <span>
                      {feedbackSubmitted
                        ? '₹20 repeat perk unlocked for 14 days!'
                        : 'Submit feedback & unlock ₹20 repeat perk'}
                    </span>
                  </button>

                  {feedbackSubmitted && (
                    <button
                      type="button"
                      onClick={() => setViewMode('brand')}
                      className="text-center text-[12px] font-label font-semibold text-light-primary hover:underline cursor-pointer"
                    >
                      See +1 feedback live in Brand Report →
                    </button>
                  )}
                </article>

                {/* Compact 14-Day Repeat Tracker Card */}
                <article className="bg-white border border-light-outline-variant rounded-2xl p-4 shadow-[var(--shadow-card)] flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          repeatSimulated
                            ? 'bg-success-container text-success'
                            : 'bg-peach-tint text-light-primary'
                        }`}
                      >
                        <Repeat2 className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-headline font-bold text-[14px] text-navy leading-tight">
                          14-Day Repeat Tracker
                        </h3>
                        <p className="text-[11px] text-light-on-surface-variant truncate">
                          {repeatSimulated
                            ? 'Full-price repeat verified ✓ (+1 in report)'
                            : 'Bought again at full price? (Demo check)'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onToggleRepeat}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl font-headline font-semibold text-[12px] transition-colors cursor-pointer ${
                        repeatSimulated
                          ? 'bg-light-surface-container text-navy border border-light-outline'
                          : 'bg-brand-orange hover:bg-light-primary text-navy hover:text-white'
                      }`}
                    >
                      <Repeat2 className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {repeatSimulated
                          ? 'Reset repeat demo'
                          : 'Simulate 14-day repeat purchase'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('brand')}
                      className="px-3 py-2 rounded-xl bg-navy text-white hover:bg-navy-soft font-headline font-semibold text-[12px] transition-colors cursor-pointer shrink-0"
                    >
                      Report →
                    </button>
                  </div>
                </article>
              </aside>
            </motion.div>
          ) : (
            <motion.div
              key="launchpad-brand-report"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-6"
            >
              {/* Campaign Funnel Card */}
              <article className="bg-white border border-light-outline-variant rounded-2xl p-5 md:p-6 shadow-[var(--shadow-card)] flex flex-col gap-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-light-outline-variant pb-4">
                  <div>
                    <h2 className="font-headline font-bold text-[18px] text-navy">
                      Campaign Funnel (per campaign)*
                    </h2>
                    <p className="text-[13px] text-light-on-surface-variant">
                      Single-campaign benchmark across verified hostel pools
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {(feedbackSubmitted || repeatSimulated) && (
                      <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label font-bold text-[11px]">
                        Live demo synced
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-full bg-peach-tint text-on-peach font-label font-semibold text-[11px]">
                      *Illustrative assumptions
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Trials */}
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-light-primary shrink-0" />
                        <span className="font-headline font-bold text-[15px] text-navy">
                          Student trials at ₹19–49
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="font-headline font-extrabold text-[22px] text-navy">
                          {LAUNCHPAD_FUNNEL_BASE.trials.toLocaleString('en-IN')}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-peach-tint text-on-peach font-label font-bold text-[11px]">
                          100%
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-5 rounded-full bg-light-surface-container overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full bg-brand-orange rounded-full origin-left"
                      />
                    </div>
                  </div>

                  {/* Feedback */}
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <MessageSquareHeart className="w-4 h-4 text-light-primary shrink-0" />
                        <span className="font-headline font-bold text-[15px] text-navy">
                          Give feedback (3-tap quick Qs)
                        </span>
                        {feedbackSubmitted && (
                          <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label font-bold text-[10px]">
                            +1 from your Student View
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="font-headline font-extrabold text-[22px] text-navy">
                          {feedbackSubmitted
                            ? feedbackCount.toLocaleString('en-IN')
                            : `~${LAUNCHPAD_FUNNEL_BASE.feedbackBase.toLocaleString('en-IN')}`}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-navy text-white font-label font-bold text-[11px]">
                          {feedbackPct}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-5 rounded-full bg-light-surface-container overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{
                          scaleX: feedbackCount / LAUNCHPAD_FUNNEL_BASE.trials,
                        }}
                        transition={{
                          duration: 0.5,
                          delay: 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full w-full bg-navy rounded-full origin-left"
                      />
                    </div>
                  </div>

                  {/* Repeat */}
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <TrendingUp className="w-4 h-4 text-success shrink-0" />
                        <span className="font-headline font-bold text-[15px] text-navy">
                          Repeat at full price (within 14 days)
                        </span>
                        {repeatSimulated && (
                          <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label font-bold text-[10px]">
                            +1 repeat simulated
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="font-headline font-extrabold text-[22px] text-success">
                          {repeatMin.toLocaleString('en-IN')}–
                          {repeatMax.toLocaleString('en-IN')}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-success text-white font-label font-bold text-[11px]">
                          {repeatRateDisplay}
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-5 rounded-full bg-light-surface-container overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{
                          scaleX: repeatSimulated
                            ? repeatMid / LAUNCHPAD_FUNNEL_BASE.trials
                            : 0.04,
                        }}
                        transition={{
                          duration: 0.55,
                          delay: 0.14,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full w-full bg-success rounded-full origin-left min-w-[26px]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <span className="text-light-on-surface-variant">
                    Want to watch the funnel move live?
                  </span>
                  <button
                    type="button"
                    onClick={() => setViewMode('student')}
                    className="inline-flex items-center gap-1 font-label font-semibold text-light-primary hover:underline cursor-pointer"
                  >
                    <span>Open Student View trials &amp; feedback</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>

              {/* 3-Card Unit Economics & Benchmark Strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {LAUNCHPAD_BENCHMARKS.map((card) => {
                  const style =
                    card.tone === 'orange'
                      ? 'bg-brand-orange border-brand-orange text-navy'
                      : card.tone === 'navy'
                        ? 'bg-navy border-navy text-white'
                        : 'bg-white border-light-outline-variant text-navy'
                  const subText =
                    card.tone === 'orange'
                      ? 'text-navy/85'
                      : card.tone === 'navy'
                        ? 'text-peach-tint/85'
                        : 'text-light-on-surface-variant'

                  return (
                    <article
                      key={card.id}
                      className={`rounded-2xl border p-5 shadow-[var(--shadow-card)] flex flex-col gap-2 ${style}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <BadgeIndianRupee
                          className={`w-5 h-5 shrink-0 ${
                            card.tone === 'navy'
                              ? 'text-brand-orange'
                              : card.tone === 'orange'
                                ? 'text-navy'
                                : 'text-light-primary'
                          }`}
                        />
                        <span
                          className={`text-[10px] font-label font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            card.tone === 'navy'
                              ? 'bg-white/10 text-white/80'
                              : card.tone === 'orange'
                                ? 'bg-navy text-white'
                                : 'bg-peach-tint text-on-peach'
                          }`}
                        >
                          *Illustrative
                        </span>
                      </div>
                      <span className="font-headline font-extrabold text-[26px] leading-tight tabular-nums mt-1">
                        {card.value}
                      </span>
                      <p className="font-headline font-semibold text-[13px] leading-snug">
                        {card.label}
                      </p>
                      <p className={`text-[12px] leading-relaxed ${subText}`}>
                        {card.detail}
                      </p>
                    </article>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Explicit Footnote Banner */}
        <div className="rounded-xl bg-light-surface-container border border-light-outline-variant px-4 py-3 flex items-start gap-2.5 text-[12px] text-light-on-surface-variant">
          <Info className="w-4 h-4 text-light-primary shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {LAUNCHPAD_META.footnote} ({LAUNCHPAD_META.pilotNote})
          </p>
        </div>
      </div>
    </div>
  )
}
