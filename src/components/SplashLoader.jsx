import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import SwiggyMark from './SwiggyMark.jsx'

/**
 * Full-screen, non-interactive intro splash (~2.4s total).
 * Phases:
 *  - 'loading' (0.0s – 1.7s): Fluid eased loading bar fills 0% → 100% while
 *    the Swiggy icon breathes subtly with a delicate radiating halo ring.
 *  - 'zoom'    (1.7s – 2.4s): Loading bar fades out in 0.15s, then the Swiggy
 *    icon zooms rapidly toward the viewer (scale 1 → 35) while the backdrop
 *    cross-fades smoothly into the settling main app.
 *
 * Uses strictly GPU-composited transform & opacity properties for locked 60fps
 * with overflow-hidden so zero horizontal scrollbar flicker ever appears.
 */
export default function SplashLoader({ onZoomStart, onComplete }) {
  const [phase, setPhase] = useState('loading')

  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    const zoomTimer = window.setTimeout(() => {
      setPhase('zoom')
      onZoomStart?.()
    }, 1700)

    const doneTimer = window.setTimeout(() => {
      onComplete?.()
    }, 2420)

    return () => {
      window.clearTimeout(zoomTimer)
      window.clearTimeout(doneTimer)
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
    }
  }, [onZoomStart, onComplete])

  const isZooming = phase === 'zoom'

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center select-none pointer-events-auto touch-none"
      style={{
        background:
          'radial-gradient(circle at 50% 46%, #FF6B24 0%, #FF5200 54%, #E64400 100%)',
        willChange: 'opacity',
      }}
      initial={{ opacity: 1 }}
      animate={{ opacity: isZooming ? 0 : 1 }}
      transition={
        isZooming
          ? { duration: 0.56, delay: 0.14, ease: [0.65, 0, 0.35, 1] }
          : { duration: 0.01 }
      }
    >
      {/* Subtle ambient glow layer for depth without clutter */}
      <motion.div
        className="absolute w-[420px] h-[420px] sm:w-[480px] sm:h-[480px] rounded-full bg-white/18 blur-3xl pointer-events-none"
        style={{ willChange: 'transform, opacity' }}
        initial={{ scale: 0.85, opacity: 0.55 }}
        animate={
          isZooming
            ? { scale: 2.2, opacity: 0 }
            : { scale: [0.88, 1.1, 0.88], opacity: [0.45, 0.78, 0.45] }
        }
        transition={
          isZooming
            ? { duration: 0.45, ease: 'easeOut' }
            : { duration: 1.7, ease: 'easeInOut' }
        }
      />

      {/* Centered mark + minimal loading bar */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Soft concentric pulse ring during loading */}
        <motion.div
          className="absolute w-[132px] h-[132px] sm:w-[152px] sm:h-[152px] rounded-[36px] border border-white/35 pointer-events-none"
          style={{ willChange: 'transform, opacity' }}
          initial={{ scale: 1, opacity: 0.5 }}
          animate={
            isZooming
              ? { scale: 1.8, opacity: 0 }
              : { scale: [1, 1.5], opacity: [0.45, 0] }
          }
          transition={
            isZooming
              ? { duration: 0.25, ease: 'easeOut' }
              : { duration: 1.35, ease: [0.16, 1, 0.3, 1], repeat: 1 }
          }
        />

        {/* Swiggy icon: bold presence, subtle breathing pulse → fluid zoom into app */}
        <motion.div
          className="relative flex items-center justify-center rounded-[32px] sm:rounded-[36px] w-[128px] h-[128px] sm:w-[148px] sm:h-[148px]"
          style={{
            transformOrigin: 'center center',
            willChange: 'transform, opacity',
            filter: isZooming
              ? 'none'
              : 'drop-shadow(0 22px 42px rgba(130, 26, 0, 0.32))',
          }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={
            isZooming
              ? { scale: 28, opacity: [1, 1, 0] }
              : { scale: [0.9, 1.0, 1.06, 1.0], opacity: 1 }
          }
          transition={
            isZooming
              ? {
                  scale: { duration: 0.68, ease: [0.76, 0, 0.24, 1] },
                  opacity: { duration: 0.68, times: [0, 0.5, 1], ease: 'easeInOut' },
                }
              : {
                  scale: {
                    duration: 1.65,
                    times: [0, 0.22, 0.62, 1],
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: { duration: 0.35, ease: 'easeOut' },
                }
          }
        >
          <SwiggyMark className="w-[128px] h-[128px] sm:w-[148px] sm:h-[148px]" />
        </motion.div>

        {/* Minimal rounded loading bar */}
        <motion.div
          className="mt-9 w-52 sm:w-56 h-1.5 rounded-full bg-white/25 overflow-hidden relative shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)]"
          style={{ willChange: 'opacity, transform' }}
          initial={{ opacity: 0, y: 6 }}
          animate={{
            opacity: isZooming ? 0 : 1,
            y: isZooming ? 8 : 0,
          }}
          transition={
            isZooming
              ? { duration: 0.15, ease: 'easeOut' }
              : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <motion.div
            className="h-full w-full rounded-full bg-white origin-left relative overflow-hidden"
            style={{ willChange: 'transform' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 1.62,
              ease: [0.34, 0.01, 0.18, 1],
            }}
          >
            {/* Moving specular shimmer highlight */}
            <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-splash-shimmer" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}
