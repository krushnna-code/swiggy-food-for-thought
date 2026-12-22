export const POOL_CONFIG = {
  id: 'pool-fri-biryani-h4',
  orderId: 'CP-8492',
  campusLocation: 'IIT Hostel 4',
  slotLabel: 'Fri lunch drop, 1:00 pm',
  pickupWindow: '1:00–1:15 pm',
  pickupGate: 'Hostel 4 Main Security Gate',
  pickupPost: 'Hostel 4 Main Security Post',
  pickupDirections:
    'Look for the orange Swiggy Campus Pool insulated crate right beside the guard desk.',
  pickupCode: '4821',
  dishName: 'Chicken Dum Biryani',
  dishDescription:
    'Full 500g boneless dum biryani plate with cooling burani raita & salan, packed in tamper-sealed batch boxes for Hostel 4’s Friday 1:00 pm gate drop.',
  kitchenName: 'Behrouz-style kitchen',
  kitchenDistance: '1.2 km',
  kitchenRating: '4.4',
  kitchenBadge: 'FSSAI Verified',
  heroImage: '/assets/biryani.jpg',
  socialProof: '14 from your wing joined · Aman shared in H4 Foodies',
  initialCount: 57,
  maxCapacity: 120,
  initialCountdownSeconds: 3 * 3600 + 42 * 60 + 10, // 03:42:10
  payWindowSeconds: 14 * 60 + 20, // 14:20
  menuPrice: 159,
  normalAllInPrice: 223,
  minStudentsToRun: 20,
  cartCapLimit: 1000,
  tiers: [
    {
      id: 'tier-1',
      level: 1,
      minJoins: 20,
      price: 119,
      discountPct: 47,
      label: 'Tier 1',
    },
    {
      id: 'tier-2',
      level: 2,
      minJoins: 40,
      price: 99,
      discountPct: 56,
      label: 'Tier 2',
    },
    {
      id: 'tier-3',
      level: 3,
      minJoins: 80,
      price: 79,
      discountPct: 65,
      label: 'Tier 3',
    },
  ],
}

export function getTierState(count) {
  const { tiers, normalAllInPrice, maxCapacity, minStudentsToRun } = POOL_CONFIG
  const capped = Math.min(count, maxCapacity)
  const isWaitlisted = count >= maxCapacity
  const isCancelled = count < minStudentsToRun

  let activeTier = null
  let nextTier = tiers[0]

  for (let i = 0; i < tiers.length; i += 1) {
    if (capped >= tiers[i].minJoins) {
      activeTier = tiers[i]
      nextTier = tiers[i + 1] || null
    }
  }

  const price = activeTier ? activeTier.price : null
  const savings = price !== null ? normalAllInPrice - price : 0
  const discountPct = activeTier ? activeTier.discountPct : 0
  const remainingToNext = nextTier ? Math.max(0, nextTier.minJoins - count) : 0

  return {
    count,
    capped,
    activeTier,
    nextTier,
    price,
    savings,
    discountPct,
    remainingToNext,
    isCancelled,
    isWaitlisted,
  }
}

export function formatCountdown(totalSeconds) {
  const s = Math.max(0, totalSeconds)
  const hrs = Math.floor(s / 3600)
  const mins = Math.floor((s % 3600) / 60)
  const secs = s % 60
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':')
}

export function formatShortTimer(totalSeconds) {
  const s = Math.max(0, totalSeconds)
  const mins = Math.floor(s / 60)
  const secs = s % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function formatTimestamp() {
  const now = new Date()
  return now.toLocaleTimeString('en-IN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

export const POOL_RULES = [
  {
    id: 'below-20',
    title: 'Below 20 joins? Pool cancels at ₹0',
    summary:
      'If fewer than 20 hostelmates commit by cutoff, the pool automatically cancels. Because nobody pays before lock, no refund is ever needed.',
    tag: 'Zero risk',
  },
  {
    id: 'free-cancel',
    title: 'Free cancellation before cutoff',
    summary:
      'Changed your mind or heading to the mess instead? Leave the pool with one tap anytime before Friday 10:30 am at zero cost. After payment, standard Swiggy policy applies.',
    tag: 'Flexible',
  },
  {
    id: 'upi-retry',
    title: '15-minute UPI payment retry window',
    summary:
      'UPI technical declines average ~0.7–0.8% (NPCI). If a payment drops, your seat stays reserved for 15 minutes so you can retry without losing the unlocked tier.',
    tag: 'Safe checkout',
  },
  {
    id: 'capacity',
    title: 'Waitlist beyond 120 plates/slot',
    summary:
      'Each partner kitchen commits a max batch capacity (120 plates here) to guarantee freshness and on-time cooking. Extra joins roll onto the waitlist for the next slot.',
    tag: 'Freshness cap',
  },
]

export const UPCOMING_POOLS = [
  {
    id: 'paneer-roll',
    title: 'Paneer Tikka Roll',
    slot: 'Fri Dinner · 8:00 pm gate drop',
    meta: 'From ₹69 at 60 joins · Opens 4:00 pm',
    kitchen: 'Kathi Junction · 0.9 km',
    tag: 'Veg',
    image: '/assets/paneer-roll.jpg',
    fallbackColor: '#D97706',
  },
  {
    id: 'cold-coffee',
    title: 'Cold Coffee Combo',
    slot: 'Sat Evening · 5:30 pm gate drop',
    meta: 'From ₹59 at 50 joins · Opens Sat 12:00 pm',
    kitchen: 'Roast & Crumb · 1.4 km',
    tag: 'Snack + Sip',
    image: '/assets/cold-coffee.jpg',
    fallbackColor: '#78350F',
  },
  {
    id: 'chole-bhature',
    title: 'Punjabi Chole Bhature',
    slot: 'Sun Brunch · 11:30 am gate drop',
    meta: 'From ₹65 at 45 joins · Opens Sat 7:00 pm',
    kitchen: 'Amritsari Haveli · 1.6 km',
    tag: 'Veg',
    image: '/assets/chole-bhature.jpg',
    fallbackColor: '#B45309',
  },
]

export const TIMELINE_STAGES = [
  {
    id: 'locked',
    step: 1,
    title: 'Pool Locked',
    subtitle: 'Final paid count confirmed with partner kitchen.',
    eta: '10:45 am',
  },
  {
    id: 'cooking',
    step: 2,
    title: 'Batch Cooking',
    subtitle: 'Cooking exact paid quantity in one dum batch · Dispatch 12:40 pm.',
    eta: '11:30 am – 12:40 pm',
  },
  {
    id: 'enroute',
    step: 3,
    title: 'Rider Wave En Route',
    subtitle: 'Insulated bulk crates rolling to Hostel 4 Gate (2–4 planned runs).',
    eta: '12:40 – 12:58 pm',
  },
  {
    id: 'ready',
    step: 4,
    title: 'Gate Drop Ready',
    subtitle: 'Pick up at Hostel 4 Security Post inside the 15-min window.',
    eta: '1:00 – 1:15 pm',
  },
]

export const RATING_TAGS = [
  'Piping hot',
  'Great value',
  'Fast gate pickup',
  'Generous portion',
  'Sealed neatly',
]

export const WHATSAPP_GROUP_NAME = 'H4 Foodies'

/* -------------------------------------------------------------------------- */
/*  Swiggy Launchpad — Second Revenue Line · Brand-Funded Trials (*Illustrative) */
/* -------------------------------------------------------------------------- */

export const LAUNCHPAD_META = {
  eyebrow: 'Second Revenue Line · Brand-Funded Trials',
  pilotNote: 'Brand pilots: Phase 3, Aug–Dec 2027 · Illustrative*',
  headline: 'Swiggy Launchpad · Brand-Funded Trials',
  subtitle:
    'Try new snacks and drinks for ₹19–₹49 alongside your Hostel 4 gate drop — brands fund the intro price.',
  subsidyBadge: '₹0 Swiggy subsidy',
  subsidyFullBadge: '₹0 Swiggy subsidy · Funded by partner brand',
  footnote:
    'Swiggy never subsidises the trial — revenue comes from campaign fee + brand-funded intro price. Figures marked * are illustrative.',
}

export const LAUNCHPAD_TRIALS = [
  {
    id: 'trial-cold-brew',
    name: 'Artisanal Cold Brew Can (250ml)',
    shortName: 'Artisanal Cold Brew Can',
    brand: 'Roastery Labs',
    badge: 'Brand-Funded · -69%',
    badgeTone: 'orange',
    category: 'Beverage',
    trialPrice: 29,
    retailPrice: 95,
    tagline:
      'Zero-sugar single-estate cold brew. Packed chilled inside your Hostel 4 batch crate.',
    image: '/assets/launchpad-cold-brew.jpg',
    showInCheckout: true,
    accentFrom: '#3B2314',
    accentTo: '#C26A2E',
  },
  {
    id: 'trial-protein-bar',
    name: 'Choco Almond Protein Bar (50g)',
    shortName: 'Choco Almond Protein Bar',
    brand: 'WholeCraft Nutrition',
    badge: '62% student repeat',
    badgeTone: 'navy',
    category: 'Protein Snack',
    trialPrice: 19,
    retailPrice: 70,
    tagline:
      '18g clean whey protein with roasted almonds. No artificial sweeteners.',
    image: '/assets/launchpad-protein-bar.jpg',
    showInCheckout: true,
    accentFrom: '#23192D',
    accentTo: '#7C4D3B',
  },
  {
    id: 'trial-makhana',
    name: 'Peri-Peri Roasted Makhana (40g)',
    shortName: 'Peri-Peri Roasted Makhana',
    brand: 'PopSeed Snacks',
    badge: 'Late-Night Favorite',
    badgeTone: 'orange',
    category: 'Snack',
    trialPrice: 25,
    retailPrice: 65,
    tagline:
      'Slow-roasted foxnuts tossed in peri-peri spice. Built for 1 am hostel study sessions.',
    image: '/assets/launchpad-makhana.jpg',
    showInCheckout: false,
    accentFrom: '#92400E',
    accentTo: '#FC8019',
  },
]

export const LAUNCHPAD_STEPS = [
  { step: 1, label: 'Add ₹19–₹49 trial', detail: 'Brand-funded add-on' },
  { step: 2, label: 'Rides with gate drop', detail: 'Same insulated crate' },
  { step: 3, label: '3-tap feedback', detail: 'Feeds Brand Report' },
  { step: 4, label: '14-day repeat perk', detail: 'Full-price check' },
]

export const LAUNCHPAD_FEEDBACK_QUESTIONS = [
  {
    id: 'taste',
    prompt: '1. How did it taste?',
    options: ['Loved it', 'Good', 'Okay'],
    defaultOption: 'Loved it',
  },
  {
    id: 'worth',
    prompt: '2. Worth full price (₹95)?',
    options: ['Yes, worth it', 'Only on deal', 'No'],
    defaultOption: 'Only on deal',
  },
  {
    id: 'repeat',
    prompt: '3. Would you buy again in 14 days?',
    options: ['Yes, definitely', 'Maybe'],
    defaultOption: 'Yes, definitely',
  },
]

export const LAUNCHPAD_FUNNEL_BASE = {
  trials: 20000,
  feedbackBase: 6000, // ~30%
  repeatMinBase: 600, // 3%
  repeatMaxBase: 1000, // 5%
  repeatMidBase: 800, // 4% (for live conversion display)
}

export const LAUNCHPAD_BENCHMARKS = [
  {
    id: 'agency',
    value: '₹10–30 / contact',
    label: 'Typical Indian sampling agency benchmark*',
    detail: 'No proof of whether the student ever buys at full price.',
    tone: 'neutral',
  },
  {
    id: 'fee',
    value: '₹20 fee / trial',
    label: 'Illustrative Launchpad campaign fee*',
    detail: 'Plus brand-funded intro price — ₹0 Swiggy subsidy.',
    tone: 'orange',
  },
  {
    id: 'revenue',
    value: '~₹6 Cr / yr',
    label: 'Year 3 revenue (150 × 20,000 × ₹20)*',
    detail: 'vs. ₹11,927 Cr FY26 platform services revenue (reference).',
    tone: 'navy',
  },
]
