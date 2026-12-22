import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  PartyPopper,
  AlertTriangle,
  Clock,
  ShieldCheck,
  QrCode,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Soup,
  UtensilsCrossed,
  RefreshCcw,
  Sparkles,
  Plus,
  Check,
  Coffee,
  Cookie,
} from 'lucide-react'
import {
  LAUNCHPAD_META,
  LAUNCHPAD_TRIALS,
  POOL_CONFIG,
  formatShortTimer,
  getTierState,
} from '../data/poolData.js'

const CHECKOUT_TRIAL_ICONS = {
  'trial-cold-brew': Coffee,
  'trial-protein-bar': Cookie,
}

export default function CutoffPayScreen({
  joinedCount,
  isPaid,
  payTimerSeconds,
  selectedTrialIds = [],
  onToggleTrial,
  onSimulate82,
  onPaySuccess,
  onPayFail,
  onGoToTracker,
  onBackToLive,
  onOpenLaunchpad,
}) {
  const [paying, setPaying] = useState(false)
  const [upiFailed, setUpiFailed] = useState(false)
  const [thumbFailed, setThumbFailed] = useState(false)

  const tier = getTierState(joinedCount)
  const effectivePrice = tier.price ?? 99
  const effectiveSavings = POOL_CONFIG.normalAllInPrice - effectivePrice

  const selectedTrials = LAUNCHPAD_TRIALS.filter((t) =>
    selectedTrialIds.includes(t.id)
  )
  const trialTotal = selectedTrials.reduce((sum, t) => sum + t.trialPrice, 0)
  const trialRetailSavings = selectedTrials.reduce(
    (sum, t) => sum + (t.retailPrice - t.trialPrice),
    0
  )
  const grandTotal = effectivePrice + trialTotal
  const checkoutTrials = LAUNCHPAD_TRIALS.filter((t) => t.showInCheckout)

  useEffect(() => {
    setUpiFailed(false)
    setPaying(false)
  }, [joinedCount, selectedTrialIds.length])

  const handlePayClick = () => {
    if (paying || isPaid || tier.isCancelled) return
    setUpiFailed(false)
    setPaying(true)
    window.setTimeout(() => {
      setPaying(false)
      onPaySuccess(grandTotal, effectivePrice, trialTotal)
    }, 1200)
  }

  const handleSimulateFail = () => {
    if (paying || isPaid || tier.isCancelled) return
    setPaying(true)
    window.setTimeout(() => {
      setPaying(false)
      setUpiFailed(true)
      onPayFail(grandTotal)
    }, 700)
  }

  return (
    <div className="flex flex-col pb-28 md:pb-12">
      {/* Full-Width Dynamic Status Banner */}
      {tier.isCancelled ? (
        <section className="bg-navy text-white border-b border-warning/40">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-5 md:py-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-warning-container text-warning flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h1 className="font-headline font-extrabold text-[22px] md:text-[28px] leading-tight text-white">
                  Pool Cancelled — Below 20 joins · Nobody was charged
                </h1>
                <p className="font-body text-[14px] md:text-[15px] text-peach-tint tabular-nums">
                  Only {joinedCount} students joined before cutoff. Because nobody
                  pays before lock, ₹0 refunds are needed.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onSimulate82}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-orange hover:bg-peach-strong text-navy font-headline font-bold text-[14px] transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              <span>Simulate 82 joins</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      ) : (
        <section className="bg-navy text-white border-b border-navy-soft">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-5 md:py-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-brand-orange text-white flex items-center justify-center shrink-0">
                <PartyPopper className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h1 className="font-headline font-extrabold text-[22px] md:text-[28px] leading-tight text-white tabular-nums">
                  Pool Closed · Price Locked at ₹{effectivePrice}!
                </h1>
                <p className="font-body text-[14px] md:text-[15px] text-peach-tint tabular-nums">
                  {joinedCount} students joined — You saved ₹{effectiveSavings} vs
                  ₹{POOL_CONFIG.normalAllInPrice} all-in
                </p>
              </div>
            </div>
            <span className="px-4 py-2 rounded-full bg-brand-orange text-navy font-headline font-bold text-[13px] md:text-[14px] tabular-nums shrink-0">
              {tier.activeTier.label} Unlocked · -{tier.discountPct}%
            </span>
          </div>
        </section>
      )}

      {/* Main 12-Col Grid */}
      <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6 pt-6 md:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column (7 cols): Order Summary */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <article className="bg-white border border-light-outline-variant rounded-2xl p-5 md:p-6 shadow-[var(--shadow-card)] flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-4">
                <div>
                  <h2 className="font-headline font-bold text-[18px] text-navy">
                    Your Pool Order
                  </h2>
                  <p className="text-[13px] text-light-on-surface-variant">
                    {POOL_CONFIG.kitchenName} · {POOL_CONFIG.kitchenDistance}{' '}
                    from campus
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full font-label font-semibold text-[12px] tabular-nums shrink-0 ${
                    tier.isCancelled
                      ? 'bg-warning-container text-warning'
                      : 'bg-success text-white'
                  }`}
                >
                  {tier.isCancelled
                    ? 'Cancelled · ₹0'
                    : `${joinedCount} paid-ready`}
                </span>
              </div>

              {/* Dish Thumbnail & Qty */}
              <div className="flex items-center gap-4">
                {thumbFailed ? (
                  <div className="w-24 h-20 rounded-xl bg-navy text-white flex items-center justify-center shrink-0">
                    <UtensilsCrossed className="w-6 h-6 text-brand-orange" />
                  </div>
                ) : (
                  <img
                    src={POOL_CONFIG.heroImage}
                    alt={POOL_CONFIG.dishName}
                    className="w-24 h-20 md:w-28 md:h-24 object-cover rounded-xl border border-light-outline-variant shrink-0"
                    onError={() => setThumbFailed(true)}
                  />
                )}
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-headline font-bold text-[16px] text-navy truncate">
                      {POOL_CONFIG.dishName}
                    </h3>
                    <span className="font-headline font-bold text-[16px] text-navy tabular-nums shrink-0">
                      {tier.isCancelled ? '₹0' : `₹${effectivePrice}`}
                    </span>
                  </div>
                  <p className="text-[13px] text-light-on-surface-variant">
                    Qty: 1 plate (500g) · Includes burani raita &amp; tamper-sealed
                    box
                  </p>
                  <span
                    className={`font-label font-semibold text-[12px] tabular-nums ${
                      tier.isCancelled ? 'text-warning' : 'text-success'
                    }`}
                  >
                    {tier.isCancelled
                      ? 'No charge — pool fell below minimum 20 joins'
                      : `Normal all-in ₹${POOL_CONFIG.normalAllInPrice} → Saved ₹${effectiveSavings}`}
                  </span>
                </div>
              </div>

              {/* Pickup Gate & Verification */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-light-outline-variant">
                <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-light-primary shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-label font-semibold text-light-on-surface-variant uppercase tracking-wide">
                      Gate Pickup Slot
                    </span>
                    <span className="font-headline font-semibold text-[14px] text-navy">
                      {POOL_CONFIG.pickupGate}
                    </span>
                    <span className="text-[13px] text-light-on-surface-variant tabular-nums">
                      Friday · {POOL_CONFIG.pickupWindow}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-label font-semibold text-light-on-surface-variant uppercase tracking-wide">
                      Campus Eligibility
                    </span>
                    <span className="font-headline font-semibold text-[14px] text-navy">
                      Student Rewards Verified
                    </span>
                    <span className="text-[13px] text-light-on-surface-variant">
                      Verified {POOL_CONFIG.campusLocation} ID
                    </span>
                  </div>
                </div>
              </div>

              {/* Kitchen Batch Assurance */}
              <div className="rounded-xl bg-brand-orange px-4 py-3 flex items-center gap-3 text-navy">
                <Soup className="w-5 h-5 shrink-0" />
                <p className="text-[13px] md:text-[14px] font-medium leading-snug">
                  <strong>Only paid orders are cooked</strong> — the kitchen
                  prepares the exact locked batch right after this payment window
                  closes at 10:45 am.
                </p>
              </div>
            </article>

            {/* Add a Brand-Funded Trial (Launchpad) Card */}
            {!tier.isCancelled && (
              <article className="bg-white border border-light-outline-variant rounded-2xl p-5 md:p-6 shadow-[var(--shadow-card)] flex flex-col gap-4">
                <div className="flex flex-wrap items-start justify-between gap-2.5 border-b border-light-outline-variant pb-3.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-peach-tint text-light-primary flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <h2 className="font-headline font-bold text-[16px] text-navy leading-snug">
                        Add a Brand-Funded Trial (Launchpad)
                      </h2>
                      <p className="text-[12px] text-light-on-surface-variant">
                        Illustrative brand campaigns · Add-on to your pool order
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label font-semibold text-[11px] shrink-0">
                    {LAUNCHPAD_META.subsidyFullBadge}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {checkoutTrials.map((trial) => {
                    const isSelected = selectedTrialIds.includes(trial.id)
                    const TrialIcon = CHECKOUT_TRIAL_ICONS[trial.id] || Sparkles
                    return (
                      <div
                        key={trial.id}
                        className={`rounded-xl p-3.5 border transition-all flex flex-col justify-between gap-3 ${
                          isSelected
                            ? 'bg-peach-tint/55 border-brand-orange shadow-xs'
                            : 'bg-light-surface-container-low border-light-outline-variant hover:border-brand-orange/60'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {trial.image ? (
                            <img
                              src={trial.image}
                              alt={trial.name}
                              className="w-12 h-12 rounded-xl object-cover border border-light-outline-variant shrink-0 shadow-xs"
                            />
                          ) : (
                            <div
                              className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
                              style={{
                                background: `linear-gradient(135deg, ${trial.accentFrom}, ${trial.accentTo})`,
                              }}
                            >
                              <TrialIcon className="w-4 h-4" />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] font-label font-bold uppercase tracking-wider text-light-primary block truncate">
                              {trial.brand}
                            </span>
                            <h3 className="font-headline font-bold text-[14px] text-navy leading-snug">
                              {trial.name}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-baseline gap-1.5 tabular-nums">
                              <span className="font-headline font-extrabold text-[15px] text-navy">
                                ₹{trial.trialPrice}
                              </span>
                              <span className="text-[11px] text-light-on-surface-variant line-through">
                                ₹{trial.retailPrice} MRP
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={isPaid}
                          onClick={() => onToggleTrial?.(trial.id, 'Screen 2 Cutoff & Pay')}
                          className={`w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg font-headline font-semibold text-[12px] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                            isSelected
                              ? 'bg-success text-white hover:bg-on-success-container'
                              : 'bg-white border border-light-outline text-navy hover:border-brand-orange hover:bg-peach-tint/60'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added · Tap to remove</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5 text-light-primary" />
                              <span>+ Add to pool order</span>
                            </>
                          )}
                        </button>
                      </div>
                    )
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[12px] text-light-on-surface-variant">
                  <span>
                    Optional · Brand-funded intro price (doesn’t affect pool tier)
                  </span>
                  <button
                    type="button"
                    onClick={onOpenLaunchpad}
                    className="inline-flex items-center gap-1 font-label font-semibold text-light-primary hover:text-on-peach cursor-pointer"
                  >
                    <span>See all trials &amp; Brand Report</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            )}

            {tier.isCancelled && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onBackToLive}
                  className="px-4 py-2.5 rounded-xl bg-white border border-light-outline hover:bg-light-surface-container text-navy font-headline font-semibold text-[13px] cursor-pointer transition-colors"
                >
                  ← Back to Live Pool
                </button>
              </div>
            )}
          </div>

          {/* Right Column (5 cols): Sticky Checkout Summary Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[88px]">
            <article className="bg-white border border-light-outline-variant rounded-2xl p-5 md:p-6 shadow-[var(--shadow-action)] flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-4">
                <h2 className="font-headline font-bold text-[18px] text-navy">
                  Checkout Summary
                </h2>
                {!tier.isCancelled && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-navy text-white font-label font-semibold text-[11px] tabular-nums">
                    <Clock className="w-3 h-3 text-brand-orange" />
                    Pay in {formatShortTimer(payTimerSeconds)}
                  </span>
                )}
              </div>

              {tier.isCancelled ? (
                <div className="flex flex-col items-center text-center py-4 gap-3">
                  <div className="w-12 h-12 rounded-full bg-warning-container text-warning flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <p className="font-headline font-bold text-[16px] text-navy">
                    No payment collected
                  </p>
                  <p className="text-[13px] text-light-on-surface-variant max-w-xs">
                    Try bumping joins to 82 to test the Tier 3 locked UPI checkout
                    experience for judges.
                  </p>
                  <button
                    type="button"
                    onClick={onSimulate82}
                    className="mt-1 w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-on-peach text-white px-5 py-3.5 rounded-xl font-headline font-bold text-[14px] transition-colors cursor-pointer"
                  >
                    Simulate 82 joins (unlock ₹79)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  {/* Itemized Breakdown */}
                  <div className="flex flex-col gap-3 text-[14px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-navy">
                        {POOL_CONFIG.dishName} (1 plate · {tier.activeTier.label})
                      </span>
                      <span className="font-headline font-semibold text-navy tabular-nums">
                        ₹{effectivePrice}
                      </span>
                    </div>

                    {selectedTrials.length > 0 && (
                      <div className="rounded-xl bg-peach-tint/55 border border-brand-orange/25 px-3 py-2.5 flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span className="font-headline font-semibold text-navy inline-flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-light-primary" />
                            Launchpad trial{selectedTrials.length > 1 ? 's' : ''}
                          </span>
                          <span className="font-headline font-bold text-navy tabular-nums">
                            +₹{trialTotal}
                          </span>
                        </div>
                        {selectedTrials.map((trial) => (
                          <div
                            key={trial.id}
                            className="flex items-center justify-between gap-2 text-[12px] text-on-peach/80"
                          >
                            <span className="truncate">{trial.shortName}</span>
                            <span className="tabular-nums shrink-0">
                              ₹{trial.trialPrice}{' '}
                              <span className="line-through opacity-60">
                                ₹{trial.retailPrice}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-light-on-surface-variant">
                        Swiggy-funded coupon
                      </span>
                      <span className="font-headline font-semibold text-success tabular-nums">
                        ₹0
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-light-on-surface-variant">
                        Hidden platform fee
                      </span>
                      <span className="font-headline font-semibold text-success tabular-nums">
                        ₹0
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-light-on-surface-variant">
                        Hostel gate wave delivery
                      </span>
                      <span className="font-headline font-semibold text-success">
                        Included
                      </span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="border-t border-light-outline-variant pt-4 flex items-center justify-between gap-2">
                    <div className="flex flex-col min-w-0">
                      <span className="font-headline font-bold text-[16px] text-navy">
                        To Pay
                      </span>
                      <span className="font-label font-semibold text-[12px] text-success tabular-nums">
                        {selectedTrials.length > 0
                          ? `Pool meal ₹${effectivePrice} + Launchpad trial ₹${trialTotal}`
                          : `You save ₹${effectiveSavings} on this order`}
                      </span>
                      {selectedTrials.length > 0 && (
                        <span className="text-[11px] text-light-on-surface-variant tabular-nums">
                          Total saved: ₹{effectiveSavings + trialRetailSavings} vs
                          all-in &amp; retail
                        </span>
                      )}
                    </div>
                    <span className="font-headline font-extrabold text-[30px] text-navy leading-none tabular-nums shrink-0">
                      ₹{grandTotal}
                    </span>
                  </div>

                  {/* Optional UPI Failed Retry Banner */}
                  {upiFailed && !isPaid && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl bg-warning-container border border-warning/30 px-3.5 py-3 flex items-start gap-2.5 text-warning"
                    >
                      <RefreshCcw className="w-4 h-4 shrink-0 mt-0.5" />
                      <div className="text-[12px] leading-snug">
                        <strong className="block font-semibold">
                          UPI payment declined (simulated)
                        </strong>
                        Your Tier {tier.activeTier.level} seat at ₹{effectivePrice}{' '}
                        is held for <strong>15 minutes</strong>. Tap below to
                        retry safely.
                      </div>
                    </motion.div>
                  )}

                  {/* Payment CTA or Paid State */}
                  {isPaid ? (
                    <motion.div
                      initial={{ scale: 0.96, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex flex-col gap-3"
                    >
                      <div className="rounded-xl bg-success-container border border-success/30 px-4 py-3 flex items-center gap-2.5 text-on-success-container">
                        <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                        <div className="text-[13px] font-semibold">
                          Paid! Seat locked in batch
                          <span className="block text-[11px] font-medium opacity-85 tabular-nums">
                            Order #{POOL_CONFIG.orderId} · ₹{grandTotal} via UPI
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onGoToTracker}
                        className="w-full inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-soft text-white px-5 py-3.5 rounded-xl font-headline font-bold text-[15px] transition-colors cursor-pointer"
                      >
                        <span>Track Batch &amp; Pickup Code</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        disabled={paying}
                        onClick={handlePayClick}
                        className="w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-on-peach disabled:opacity-75 text-white px-5 py-3.5 rounded-xl font-headline font-bold text-[15px] transition-colors cursor-pointer shadow-xs tabular-nums"
                      >
                        {paying ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Confirming UPI payment…</span>
                          </>
                        ) : (
                          <>
                            <QrCode className="w-4 h-4" />
                            <span>
                              {upiFailed
                                ? `Retry ₹${grandTotal} via UPI`
                                : `Pay ₹${grandTotal} via UPI`}
                            </span>
                          </>
                        )}
                      </button>

                      <div className="flex items-center justify-between gap-2 text-[12px] pt-0.5">
                        <span className="text-light-on-surface-variant">
                          15-min retry window if UPI fails
                        </span>
                        <button
                          type="button"
                          disabled={paying}
                          onClick={handleSimulateFail}
                          className="font-label font-semibold text-warning hover:underline cursor-pointer disabled:opacity-50 shrink-0"
                        >
                          Simulate UPI fail
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </article>
          </aside>
        </div>
      </div>
    </div>
  )
}
