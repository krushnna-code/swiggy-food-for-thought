import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SplashLoader from './components/SplashLoader.jsx'
import Navbar from './components/Navbar.jsx'
import ActivePoolScreen from './components/ActivePoolScreen.jsx'
import CutoffPayScreen from './components/CutoffPayScreen.jsx'
import GateDropScreen from './components/GateDropScreen.jsx'
import LaunchpadScreen from './components/LaunchpadScreen.jsx'
import McpLogDrawer from './components/McpLogDrawer.jsx'
import Footer from './components/Footer.jsx'
import Toast from './components/Toast.jsx'
import {
  LAUNCHPAD_TRIALS,
  POOL_CONFIG,
  TIMELINE_STAGES,
  WHATSAPP_GROUP_NAME,
  formatTimestamp,
  getTierState,
} from './data/poolData.js'

let nextLogSeq = 1

function makeLog(tool, summary, payload, extra = {}) {
  nextLogSeq += 1
  return {
    id: `mcp-${nextLogSeq}-${Date.now()}`,
    tool,
    summary,
    timestamp: formatTimestamp(),
    payload,
    ...extra,
  }
}

function buildInitialLogs() {
  return [
    makeLog(
      'search_menu',
      `Queried hero pool item "${POOL_CONFIG.dishName}" near ${POOL_CONFIG.campusLocation}`,
      {
        endpoint: 'POST https://mcp.swiggy.com/food',
        tool: 'search_menu',
        params: {
          query: POOL_CONFIG.dishName,
          lat: 19.1334,
          lng: 72.9133,
          campusCluster: POOL_CONFIG.campusLocation,
        },
        response: {
          matchedKitchen: POOL_CONFIG.kitchenName,
          distanceKm: 1.2,
          rating: 4.4,
          fssaiVerified: true,
        },
      }
    ),
    makeLog(
      'get_restaurant_menu',
      `Loaded base menu ₹${POOL_CONFIG.menuPrice} (normal all-in ₹${POOL_CONFIG.normalAllInPrice}) & verified 3-tier ladder`,
      {
        endpoint: 'POST https://mcp.swiggy.com/food',
        tool: 'get_restaurant_menu',
        params: {
          kitchenId: 'kit_behrouz_h4',
          itemId: 'dish_chicken_dum_biryani_500g',
        },
        response: {
          menuPriceInr: POOL_CONFIG.menuPrice,
          normalAllInInr: POOL_CONFIG.normalAllInPrice,
          poolTiers: POOL_CONFIG.tiers.map((t) => ({
            minStudents: t.minJoins,
            lockedPriceInr: t.price,
          })),
          maxCapacity: POOL_CONFIG.maxCapacity,
        },
      },
      { meta: 'Kitchen cost sheet verified · zero Swiggy subsidy' }
    ),
  ]
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [splashKey, setSplashKey] = useState(0)
  const [appEntered, setAppEntered] = useState(false)

  const [activeTab, setActiveTab] = useState('live')
  const [joinedCount, setJoinedCount] = useState(POOL_CONFIG.initialCount)
  const [isJoined, setIsJoined] = useState(false)
  const [isPaid, setIsPaid] = useState(false)
  const [stageIndex, setStageIndex] = useState(1) // Batch Cooking active by default

  // Shared Launchpad state synced between Screen 2 (Cutoff & Pay) and Screen 4 (Launchpad)
  const [selectedTrialIds, setSelectedTrialIds] = useState([])
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)
  const [repeatSimulated, setRepeatSimulated] = useState(false)

  const [countdownSeconds, setCountdownSeconds] = useState(
    POOL_CONFIG.initialCountdownSeconds
  )
  const [payTimerSeconds, setPayTimerSeconds] = useState(
    POOL_CONFIG.payWindowSeconds
  )

  const [mcpOpen, setMcpOpen] = useState(false)
  const [mcpLogs, setMcpLogs] = useState(() => buildInitialLogs())
  const [mcpPulseKey, setMcpPulseKey] = useState(0)

  const [toast, setToast] = useState('')
  const toastTimerRef = useRef(null)

  const pushToast = useCallback((message) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2600)
  }, [])

  const appendMcpLog = useCallback((tool, summary, payload, extra = {}) => {
    setMcpLogs((prev) => [makeLog(tool, summary, payload, extra), ...prev])
    setMcpPulseKey((k) => k + 1)
  }, [])

  // Clean up toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  // Live ticking countdown (Screen 1) & checkout timer (Screen 2)
  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdownSeconds((s) => (s > 0 ? s - 1 : 0))
      if (activeTab === 'cutoff' && !isPaid) {
        setPayTimerSeconds((s) => (s > 0 ? s - 1 : 0))
      }
    }, 1000)
    return () => window.clearInterval(id)
  }, [activeTab, isPaid])

  const handleSplashZoomStart = useCallback(() => {
    setAppEntered(true)
  }, [])

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false)
    setAppEntered(true)
  }, [])

  const handleReplayIntro = useCallback(() => {
    setAppEntered(false)
    setSplashKey((k) => k + 1)
    setShowSplash(true)
  }, [])

  const logCartUpdate = useCallback(
    (newCount, actionLabel) => {
      const nextTier = getTierState(newCount)
      appendMcpLog(
        'update_food_cart',
        `${actionLabel} · ${newCount} joined → ${
          nextTier.isCancelled ? 'below 20 min' : `₹${nextTier.price}/plate`
        }`,
        {
          endpoint: 'POST https://mcp.swiggy.com/food',
          tool: 'update_food_cart',
          params: {
            poolId: POOL_CONFIG.id,
            itemId: 'dish_chicken_dum_biryani_500g',
            qty: 1,
            poolCount: newCount,
            effectivePriceInr: nextTier.price,
            tierUnlocked: nextTier.activeTier?.label ?? 'none',
          },
          poolEngineNote:
            'Dynamic tier pricing calculated by Campus Pool web app',
        },
        nextTier.isCancelled
          ? undefined
          : {
              meta: `cartCapCheck: "₹${nextTier.price} <= ₹${POOL_CONFIG.cartCapLimit.toLocaleString('en-IN')} limit ✓"`,
            }
      )
    },
    [appendMcpLog]
  )

  const handleSelectTab = useCallback(
    (tabId) => {
      setActiveTab(tabId)
      window.scrollTo({ top: 0, behavior: 'smooth' })

      const tier = getTierState(joinedCount)
      if (tabId === 'cutoff' && !tier.isCancelled) {
        appendMcpLog(
          'get_payment_options',
          `Fetched UPI payment options for locked ₹${tier.price} order`,
          {
            endpoint: 'POST https://mcp.swiggy.com/food',
            tool: 'get_payment_options',
            params: {
              poolId: POOL_CONFIG.id,
              amountInr: tier.price,
              studentVerified: true,
            },
            response: {
              methods: ['UPI_INTENT', 'UPI_QR'],
              retryWindowMinutes: 15,
              swiggyFundedCouponInr: 0,
              hiddenPlatformFeeInr: 0,
            },
          },
          { meta: 'Zero coupon gimmick · Zero hidden fee' }
        )
      }

      if (tabId === 'track') {
        const displayPrice = tier.isCancelled ? 79 : tier.price
        appendMcpLog(
          'track_food_order',
          `Subscribed to batch tracker for #${POOL_CONFIG.orderId} (${TIMELINE_STAGES[stageIndex].title})`,
          {
            endpoint: 'POST https://mcp.swiggy.com/food',
            tool: 'track_food_order',
            params: {
              orderId: POOL_CONFIG.orderId,
              pickupGate: POOL_CONFIG.pickupPost,
              pickupCode: POOL_CONFIG.pickupCode,
            },
            response: {
              stage: TIMELINE_STAGES[stageIndex].title,
              unitPriceInr: displayPrice,
              dropWindow: POOL_CONFIG.pickupWindow,
            },
          }
        )
      }
    },
    [appendMcpLog, joinedCount, stageIndex]
  )

  const handleToggleJoin = useCallback(() => {
    setIsJoined((prev) => {
      const next = !prev
      setJoinedCount((curr) => {
        const updated = next
          ? Math.min(POOL_CONFIG.maxCapacity, curr + 1)
          : Math.max(0, curr - 1)
        logCartUpdate(
          updated,
          next ? 'Student joined pool (+1)' : 'Student left pool (-1)'
        )
        return updated
      })
      pushToast(
        next
          ? 'Joined pool! Free to cancel until cutoff.'
          : 'Left pool — zero charge.'
      )
      return next
    })
  }, [logCartUpdate, pushToast])

  const handleAdjustCount = useCallback(
    (delta, isDropDemo = false) => {
      setJoinedCount((curr) => {
        const updated = Math.max(
          0,
          Math.min(POOL_CONFIG.maxCapacity, curr + delta)
        )
        logCartUpdate(
          updated,
          isDropDemo
            ? 'Demo simulated drop below 20'
            : `Demo +${delta} hostelmates joined`
        )
        return updated
      })
      setIsPaid(false)
    },
    [logCartUpdate]
  )

  const handleResetCount = useCallback(() => {
    const base = isJoined
      ? POOL_CONFIG.initialCount + 1
      : POOL_CONFIG.initialCount
    setJoinedCount(base)
    setIsPaid(false)
    logCartUpdate(base, 'Demo reset to baseline')
    pushToast(`Pool reset to ${base} joined`)
  }, [isJoined, logCartUpdate, pushToast])

  const handleSimulate82 = useCallback(() => {
    setJoinedCount(82)
    setIsPaid(false)
    logCartUpdate(82, 'Demo simulated 82 joins (Tier 3 unlocked)')
    pushToast('Tier 3 unlocked at 82 joins — ₹79/plate!')
  }, [logCartUpdate, pushToast])

  const handleShare = useCallback(async () => {
    const tier = getTierState(joinedCount)
    const priceText = tier.isCancelled
      ? 'locks at ₹119 once 20 join'
      : `currently ₹${tier.price} (drops to ₹79 at 80!)`
    const inviteText = `Join my Swiggy Campus Pool for ${POOL_CONFIG.dishName} (${POOL_CONFIG.campusLocation}, ${POOL_CONFIG.slotLabel}) — ${joinedCount} joined, ${priceText}. Free to cancel till cutoff: https://swiggy.com/campus-pool/h4-biryani`

    try {
      await navigator.clipboard.writeText(inviteText)
    } catch {
      // Clipboard may be blocked in some sandboxed previews; still show toast
    }
    pushToast(`Invite copied for ${WHATSAPP_GROUP_NAME}!`)
  }, [joinedCount, pushToast])

  const handlePaySuccess = useCallback(
    (grandTotal, mealPrice, trialTotal = 0) => {
      const total = grandTotal ?? mealPrice ?? 79
      setIsPaid(true)
      const capCheck = `₹${total} <= ₹${POOL_CONFIG.cartCapLimit.toLocaleString('en-IN')} limit ✓`
      appendMcpLog(
        'confirm_order',
        `UPI payment verified for ₹${total}${
          trialTotal > 0 ? ` (meal ₹${mealPrice} + trial ₹${trialTotal})` : ''
        } · seat locked in batch`,
        {
          endpoint: 'POST https://mcp.swiggy.com/food',
          tool: 'confirm_order',
          params: {
            poolId: POOL_CONFIG.id,
            paymentMethod: 'UPI_INTENT',
            poolMealInr: mealPrice ?? total,
            launchpadTrialInr: trialTotal,
            brandFundedTrial: trialTotal > 0,
            amountInr: total,
            cartCapCheck: capCheck,
          },
          response: {
            status: 'CONFIRMED',
            retryRequired: false,
          },
        },
        { meta: `cartCapCheck: "${capCheck}"` }
      )
      appendMcpLog(
        'place_food_order',
        `Placed pooled order #${POOL_CONFIG.orderId} into batch of ${joinedCount}`,
        {
          endpoint: 'POST https://mcp.swiggy.com/food',
          tool: 'place_food_order',
          params: {
            orderId: POOL_CONFIG.orderId,
            kitchen: POOL_CONFIG.kitchenName,
            batchCount: joinedCount,
            poolMealInr: mealPrice ?? total,
            launchpadTrialIds: selectedTrialIds,
            brandFundedTrial: trialTotal > 0,
            totalInr: total,
            pickupGate: POOL_CONFIG.pickupPost,
            cartCapCheck: capCheck,
          },
          response: {
            pickupCode: POOL_CONFIG.pickupCode,
            cookToPaidRule: 'ENFORCED',
          },
        },
        { meta: `cartCapCheck: "${capCheck}"` }
      )
      pushToast(`Paid ₹${total} via UPI! Seat locked in batch.`)
    },
    [appendMcpLog, joinedCount, pushToast, selectedTrialIds]
  )

  const handleToggleTrial = useCallback(
    (trialId, sourceLabel = 'Launchpad') => {
      const trial = LAUNCHPAD_TRIALS.find((t) => t.id === trialId)
      if (!trial) return

      setSelectedTrialIds((prev) => {
        const exists = prev.includes(trialId)
        const updated = exists
          ? prev.filter((id) => id !== trialId)
          : [...prev, trialId]

        const tier = getTierState(joinedCount)
        const mealPrice = tier.price ?? 99
        const trialTotal = LAUNCHPAD_TRIALS.filter((t) =>
          updated.includes(t.id)
        ).reduce((sum, t) => sum + t.trialPrice, 0)
        const combinedTotal = mealPrice + trialTotal
        const capCheck = `₹${combinedTotal} <= ₹${POOL_CONFIG.cartCapLimit.toLocaleString('en-IN')} limit ✓`

        appendMcpLog(
          'update_food_cart',
          `${exists ? 'Removed' : 'Added'} Launchpad trial "${trial.shortName}" (₹${trial.trialPrice}) from ${sourceLabel}`,
          {
            endpoint: 'POST https://mcp.swiggy.com/food',
            tool: 'update_food_cart',
            params: {
              poolId: POOL_CONFIG.id,
              trialId: trial.id,
              trialName: trial.name,
              brandFundedTrial: true,
              swiggySubsidyInr: 0,
              action: exists ? 'REMOVE_ADDON' : 'ADD_ADDON',
              poolMealInr: mealPrice,
              launchpadTrialTotalInr: trialTotal,
              combinedTotalInr: combinedTotal,
              cartCapCheck: capCheck,
            },
            response: {
              selectedTrialsCount: updated.length,
              fundingSource: 'PARTNER_BRAND',
            },
          },
          { meta: `brandFundedTrial: true · cartCapCheck: "${capCheck}"` }
        )

        pushToast(
          exists
            ? `Removed ${trial.shortName} from order`
            : `Added ${trial.shortName} (₹${trial.trialPrice}) to pool order!`
        )
        return updated
      })
    },
    [appendMcpLog, joinedCount, pushToast]
  )

  const handleSubmitFeedback = useCallback(
    (payload) => {
      setFeedbackSubmitted(true)
      appendMcpLog(
        'update_food_cart',
        `Logged Launchpad feedback (${payload.taste} · worth full price: ${payload.worth} · repeat: ${payload.repeat})`,
        {
          endpoint: 'POST https://mcp.swiggy.com/food',
          tool: 'update_food_cart',
          action: 'RECORD_LAUNCHPAD_FEEDBACK',
          brandFundedTrial: true,
          feedback: payload,
          brandReportDelta: { feedbackCount: '+1' },
        },
        { meta: 'Brand Report funnel incremented live' }
      )
      pushToast('Feedback logged · Feeds Brand Report live')
    },
    [appendMcpLog, pushToast]
  )

  const handleToggleRepeat = useCallback(() => {
    setRepeatSimulated((prev) => {
      const next = !prev
      pushToast(
        next
          ? '14-day full-price repeat simulated · Brand Report updated!'
          : '14-day repeat simulation reset'
      )
      return next
    })
  }, [pushToast])

  const handlePayFail = useCallback(
    (price) => {
      appendMcpLog(
        'confirm_order',
        `Simulated UPI decline at ₹${price} — 15-min seat hold activated`,
        {
          endpoint: 'POST https://mcp.swiggy.com/food',
          tool: 'confirm_order',
          params: {
            poolId: POOL_CONFIG.id,
            paymentMethod: 'UPI_INTENT',
            amountInr: price,
          },
          response: {
            status: 'RETRY_PENDING',
            reason: 'NPCI_TECHNICAL_DECLINE_SIMULATED',
            seatHeldMinutes: 15,
          },
        }
      )
    },
    [appendMcpLog]
  )

  const handleAdvanceStage = useCallback(() => {
    setStageIndex((prev) => {
      const next = Math.min(TIMELINE_STAGES.length - 1, prev + 1)
      const stage = TIMELINE_STAGES[next]
      appendMcpLog(
        'get_food_delivery_status',
        `Batch #${POOL_CONFIG.orderId} advanced → ${stage.title}`,
        {
          endpoint: 'POST https://mcp.swiggy.com/food',
          tool: 'get_food_delivery_status',
          params: { orderId: POOL_CONFIG.orderId },
          response: {
            stageNumber: stage.step,
            stageTitle: stage.title,
            etaWindow: stage.eta,
            pickupCode: POOL_CONFIG.pickupCode,
          },
        }
      )
      return next
    })
  }, [appendMcpLog])

  const handleResetStage = useCallback(() => {
    setStageIndex(1)
    pushToast('Tracker reset to Batch Cooking')
  }, [pushToast])

  return (
    <>
      {/* Main app container: scales smoothly from 0.96 → 1 and opacity 0.4 → 1 as splash zooms */}
      <motion.div
        className="min-h-screen flex flex-col bg-light-surface text-light-on-surface"
        style={{
          transformOrigin: 'center center',
          willChange: showSplash ? 'transform, opacity' : 'auto',
        }}
        initial={{ scale: 0.96, opacity: 0.4 }}
        animate={{
          scale: appEntered ? 1 : 0.96,
          opacity: appEntered ? 1 : 0.4,
        }}
        transition={{
          duration: 0.62,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Navbar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          mcpCount={mcpLogs.length}
          mcpPulseKey={mcpPulseKey}
          onOpenMcp={() => setMcpOpen(true)}
        />

        <main className="flex-1 w-full">
          <AnimatePresence mode="wait">
            {activeTab === 'live' && (
              <motion.div
                key="screen-live"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <ActivePoolScreen
                  joinedCount={joinedCount}
                  isJoined={isJoined}
                  countdownSeconds={countdownSeconds}
                  onToggleJoin={handleToggleJoin}
                  onAdjustCount={handleAdjustCount}
                  onResetCount={handleResetCount}
                  onShare={handleShare}
                  onGoToCheckout={() => handleSelectTab('cutoff')}
                  onOpenLaunchpad={() => handleSelectTab('launchpad')}
                />
              </motion.div>
            )}

            {activeTab === 'cutoff' && (
              <motion.div
                key="screen-cutoff"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <CutoffPayScreen
                  joinedCount={joinedCount}
                  isPaid={isPaid}
                  payTimerSeconds={payTimerSeconds}
                  selectedTrialIds={selectedTrialIds}
                  onToggleTrial={handleToggleTrial}
                  onSimulate82={handleSimulate82}
                  onPaySuccess={handlePaySuccess}
                  onPayFail={handlePayFail}
                  onGoToTracker={() => handleSelectTab('track')}
                  onBackToLive={() => handleSelectTab('live')}
                  onOpenLaunchpad={() => handleSelectTab('launchpad')}
                />
              </motion.div>
            )}

            {activeTab === 'track' && (
              <motion.div
                key="screen-track"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <GateDropScreen
                  joinedCount={joinedCount}
                  stageIndex={stageIndex}
                  onAdvanceStage={handleAdvanceStage}
                  onResetStage={handleResetStage}
                  onViewPools={() => handleSelectTab('live')}
                />
              </motion.div>
            )}

            {activeTab === 'launchpad' && (
              <motion.div
                key="screen-launchpad"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <LaunchpadScreen
                  selectedTrialIds={selectedTrialIds}
                  onToggleTrial={handleToggleTrial}
                  feedbackSubmitted={feedbackSubmitted}
                  onSubmitFeedback={handleSubmitFeedback}
                  repeatSimulated={repeatSimulated}
                  onToggleRepeat={handleToggleRepeat}
                  onGoToCheckout={() => handleSelectTab('cutoff')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
      </motion.div>

      {/* Non-interactive full-screen animated splash overlay */}
      <AnimatePresence>
        {showSplash && (
          <SplashLoader
            key={splashKey}
            onZoomStart={handleSplashZoomStart}
            onComplete={handleSplashComplete}
          />
        )}
      </AnimatePresence>

      {/* Simulated Swiggy Food MCP Call Log Drawer / Bottom Sheet */}
      <McpLogDrawer
        open={mcpOpen}
        onClose={() => setMcpOpen(false)}
        logs={mcpLogs}
        onClear={() => setMcpLogs([])}
      />

      {/* Transient toast feedback */}
      <Toast message={toast} />
    </>
  )
}
