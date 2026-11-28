export interface MembershipTier {
  id: string;
  name: string;
  durationLabel: string;
  durationMonths: number;
  price: number;
  compareAtPrice: number;
  perMonthDisplay: string;
  badge?: string;
  highlight?: boolean;
  description: string;
  perks: string[];
}

export interface CoachingAddon {
  id: string;
  name: string;
  monthlyPrice: number;
  summary: string;
}

export interface FitnessGoalOption {
  id: string;
  name: string;
  tagline: string;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "tier-1m",
    name: "Monthly All-Access",
    durationLabel: "1 Month",
    durationMonths: 1,
    price: 1499,
    compareAtPrice: 1800,
    perMonthDisplay: "₹1,499 / mo",
    description:
      "Flexible month-to-month access to all strength, cardio, and functional zones from 6 AM to 11 PM.",
    perks: [
      "Full free-weight, cable & cardio floor access",
      "Day-1 coach form & machine walkthrough",
      "Zero lock-in · Pay via UPI or Cash at desk",
    ],
  },
  {
    id: "tier-3m",
    name: "Quarterly Transformation",
    durationLabel: "3 Months",
    durationMonths: 3,
    price: 3999,
    compareAtPrice: 4500,
    perMonthDisplay: "₹1,333 / mo",
    badge: "Most Popular",
    highlight: true,
    description:
      "Ideal 90-day commitment window to build real strength habits, drop body fat, and lock a structured split.",
    perks: [
      "Save ₹498 vs monthly billing",
      "Custom Push/Pull/Legs or Fat-Loss workout sheet",
      "Bi-weekly progress & form check with floor coach",
    ],
  },
  {
    id: "tier-6m",
    name: "Half-Yearly Strength Club",
    durationLabel: "6 Months",
    durationMonths: 6,
    price: 6999,
    compareAtPrice: 8994,
    perMonthDisplay: "₹1,167 / mo",
    badge: "Best Value",
    description:
      "Serious consistency for Sector 52 & Wazirabad regulars with 15-day travel freeze protection included.",
    perks: [
      "Save ₹1,995 vs monthly rate",
      "Up to 15 days membership freeze for outstation travel",
      "Complimentary macro & Indian diet template",
    ],
  },
  {
    id: "tier-12m",
    name: "Annual Iron Pass",
    durationLabel: "12 Months",
    durationMonths: 12,
    price: 11999,
    compareAtPrice: 17988,
    perMonthDisplay: "₹1,000 / mo",
    badge: "₹1,000/mo Effective",
    description:
      "Lowest per-month rate in Saraswati Kunj II — complete year-round strength & cardio access till 11 PM.",
    perks: [
      "Save ₹5,989 vs monthly renewals",
      "Up to 30 days split travel freeze",
      "2 free guest passes per quarter for friends",
    ],
  },
  {
    id: "tier-buddy-3m",
    name: "Duo / Couple 3-Month Pass",
    durationLabel: "3 Months · 2 Members",
    durationMonths: 3,
    price: 7199,
    compareAtPrice: 9000,
    perMonthDisplay: "₹1,200 / person / mo",
    badge: "Train Together",
    description:
      "Designed for workout partners, spouses, or flatmates training together in Sector 52 & Ardee City.",
    perks: [
      "Two full all-access memberships under one pass",
      "Flexible shift independence (train together or solo)",
      "Partner workout split + form onboarding",
    ],
  },
  {
    id: "tier-trial-day",
    name: "Walk-In Trial / 1-Day Pass",
    durationLabel: "1 Day",
    durationMonths: 1,
    price: 199,
    compareAtPrice: 250,
    perMonthDisplay: "₹199 / day (₹0 Free 1st Trial)",
    description:
      "First-time Sector 52 residents can book a complimentary trial tour; single drop-ins are ₹199 per session.",
    perks: [
      "100% adjustable against Monthly or Quarterly signup",
      "Full floor & cardio bay testing till 11 PM",
      "Zero pressure — verify the vibe first",
    ],
  },
];

export const COACHING_ADDONS: CoachingAddon[] = [
  {
    id: "coach-floor",
    name: "Floor Coach Guidance (Included)",
    monthlyPrice: 0,
    summary:
      "Standard on-floor posture check, spotting, and equipment orientation during open hours.",
  },
  {
    id: "coach-program",
    name: "Goal Routine + Weekly Check-In",
    monthlyPrice: 499,
    summary:
      "Customized split progression, weekly weigh-in review, and Indian diet calorie calibration.",
  },
  {
    id: "coach-pt-12",
    name: "1-on-1 Personal Training (12 Sessions/mo)",
    monthlyPrice: 4500,
    summary:
      "Dedicated private trainer for 60 mins × 3 days/week with rep-by-rep coaching & accountability.",
  },
];

export const FITNESS_GOALS: FitnessGoalOption[] = [
  {
    id: "muscle-strength",
    name: "Muscle Gain & Strength",
    tagline: "Hypertrophy splits, progressive iron & protein targets",
  },
  {
    id: "fat-loss",
    name: "Fat Loss & Body Recomp",
    tagline: "Strength + incline cardio & metabolic conditioning",
  },
  {
    id: "beginner-fitness",
    name: "Beginner Form & Stamina",
    tagline: "Safe machine onboarding, energy & daily consistency",
  },
  {
    id: "ladies-toning",
    name: "Toning, Glutes & Core",
    tagline: "Supportive resistance training & posture strength",
  },
];

export const NEIGHBORHOOD_AREAS = [
  "Saraswati Kunj II (Walking Distance)",
  "Wazirabad / Bank Dhani Rd",
  "Sector 52 / Ardee City",
  "Sector 51 / 53 / Golf Course Rd",
  "Sector 56 / Sushant Lok II",
] as const;
