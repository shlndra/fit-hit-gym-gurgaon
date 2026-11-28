export interface TrainingZone {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  equipmentHighlights: string[];
  image: string;
}

export interface FloorShift {
  id: string;
  name: string;
  window: string;
  crowdLevel: "Energetic" | "Quiet & Focused" | "Peak Rush" | "Late Iron";
  bestFor: string;
  coachNote: string;
}

export interface WorkoutSplit {
  id: string;
  title: string;
  daysPerWeek: string;
  level: string;
  summary: string;
  days: {
    day: string;
    focus: string;
    keyLifts: string[];
  }[];
}

export interface ReviewThemeHighlight {
  id: string;
  category: string;
  title: string;
  summary: string;
  ratingLabel: string;
}

export const GYM_INFO = {
  name: "Fit hit Gym",
  legalAltName: "Fit and hit gym",
  hindiName: "फिट हिट जिम",
  category: "Unisex Strength, Cardio & Conditioning Gym",
  tagline: "Heavy Iron, Honest Coaching & Late-Night Training Till 11 PM",
  heroSubtitle:
    "Sector 52's 4.9★ Google-rated neighborhood gym on Bank Dhani Road, near Indian Overseas Bank. Built with red steel squat racks, full dumbbell stacks, cable & plate machines, cardio bays, and approachable floor coaches — open till 11 PM for working professionals and students.",
  rating: 4.9,
  reviewCount: 56,
  fiveStarShare: "92%",
  address: {
    short: "Bank Dhani Rd, Near Indian Overseas Bank, Sector 52, Gurugram",
    full: "Fit and hit gym, Bank Dhani Road, Near Indian Overseas Bank, Saraswati Kunj II, Wazirabad, Sector 52, Gurugram, Haryana 122003",
    mapsLabel:
      "Fit and hit gym, bank dhani road, near indian overseas, Sarswati Kunj II, Wazirabad, Sector 52, Gurugram, Haryana 122003",
    plusCode: "C3QQ+82 Gurugram, Haryana",
    landmarks: [
      "Right on Bank Dhani Road, near Indian Overseas Bank (Saraswati Kunj II)",
      "2 mins from Kushal Vatika Rd, Gyan Deep Public School & I CAN International",
      "Easy walk from Dr. Bhim Rao Ambedkar Marg, Sribhagwan TVS & Tikona Park",
      "5 mins from Ardee City, Wazirabad Chowk & Sector 52 residential pockets",
    ],
  },
  coordinates: {
    lat: 28.4382831,
    lng: 77.0875092,
  },
  googleMapsUrl:
    "https://www.google.com/maps/place/Fit+hit+Gym/@28.4382481,77.0863906,18z/data=!4m6!3m5!1s0x390d19b04fab0cf5:0x940ed19353588bd5!8m2!3d28.4382831!4d77.0875092!16s%2Fg%2F11fb0z2bk1",
  phone: {
    display: "090157 99676",
    intlDisplay: "+91 90157 99676",
    raw: "9015799676",
    whatsappNumber: "919015799676",
  },
  hours: {
    summary: "Open Daily · Closes 11:00 PM",
    openHour: 6,
    closeHour: 23,
    monSat: "6:00 AM – 11:00 PM (Morning & Evening Floor Shifts)",
    sundayNote:
      "Confirm Sunday morning / holiday open hours on 090157 99676 before walking in.",
  },
  payments: ["UPI / Google Pay", "PhonePe / Paytm", "Cash at Reception"],
} as const;

export const TRAINING_ZONES: TrainingZone[] = [
  {
    id: "zone-free-weights",
    name: "Free Weights & Red Squat Racks",
    subtitle: "Heavy Iron Core · Dumbbells & Barbells",
    description:
      "Anchored by signature crimson steel racks, adjustable flat/incline/decline benches, Olympic bars, and tiered hex & cast dumbbells built for progressive overload.",
    equipmentHighlights: [
      "2.5 kg to 40 kg paired dumbbell rack",
      "Red incline, decline & flat press benches",
      "Squat rack, Olympic deadlift bars & bumper plates",
    ],
    image: "/images/hero-gym-floor.jpg",
  },
  {
    id: "zone-machines",
    name: "Cable Crossover & Plate-Loaded Bay",
    subtitle: "Controlled Hypertrophy & Back Mechanics",
    description:
      "Smooth selectorized stacks and plate-loaded leverages so beginners isolate safely and seasoned lifters push high-volume hypertrophy sets.",
    equipmentHighlights: [
      "Lat pulldown & seated cable row stack",
      "Dual adjustable cable crossover with rope & V-bar",
      "Leg press, pec deck fly & leg curl/extension",
    ],
    image: "/images/cable-cardio-floor.jpg",
  },
  {
    id: "zone-cardio",
    name: "Cardio & Endurance Deck",
    subtitle: "Fat Burn · Stamina · Warm-Ups",
    description:
      "Dedicated motorized treadmills, cross-trainers, and upright spin cycles for steady-state fat burn, HIIT sprints, and pre-lift warmups.",
    equipmentHighlights: [
      "Incline-adjustable motorized treadmills",
      "Low-impact elliptical cross-trainers",
      "Spin bikes for leg conditioning & finishers",
    ],
    image: "/images/spin-cardio-bay.jpg",
  },
  {
    id: "zone-functional",
    name: "Functional & Kettlebell Conditioning",
    subtitle: "Explosive Core · Mobility · HIIT",
    description:
      "Rubberized conditioning floor stocked with cast kettlebells, slam balls, skipping ropes, and bodyweight rigs for athletic stamina.",
    equipmentHighlights: [
      "Cast-iron kettlebells for swings & goblet squats",
      "Barbell bumper plates & deadlift mat lane",
      "Pull-up rig, resistance bands & core mats",
    ],
    image: "/images/functional-kettlebells.jpg",
  },
  {
    id: "zone-coaching",
    name: "Floor Coaching & Personal Training",
    subtitle: "Form Correction · Beginner Onboarding",
    description:
      "Approachable on-floor trainers who check squat depth, brace mechanics, and machine seat height so you train injury-free from Day 1.",
    equipmentHighlights: [
      "Complimentary Day-1 machine & posture orientation",
      "Optional 1-on-1 personal training (PT) blocks",
      "Custom Indian veg/non-veg macro target sheets",
    ],
    image: "/images/personal-trainer-floor.jpg",
  },
];

export const FLOOR_SHIFTS: FloorShift[] = [
  {
    id: "early-morning",
    name: "Early Morning Power",
    window: "6:00 AM – 9:30 AM",
    crowdLevel: "Energetic",
    bestFor: "Pre-office lifters, runners & morning strength batches",
    coachNote: "Full compound lift guidance & morning cardio flow.",
  },
  {
    id: "midday-quiet",
    name: "Midday Quiet Floor",
    window: "9:30 AM – 4:30 PM",
    crowdLevel: "Quiet & Focused",
    bestFor: "Remote workers, students, ladies & zero-wait supersets",
    coachNote: "Zero rack wait times; ideal for beginners learning form.",
  },
  {
    id: "evening-prime",
    name: "Evening Prime Iron",
    window: "4:30 PM – 8:30 PM",
    crowdLevel: "Peak Rush",
    bestFor: "Post-work Sector 52 & Wazirabad lifters, partner training",
    coachNote: "High community energy with active floor spotting.",
  },
  {
    id: "late-night",
    name: "Late Night Till 11 PM",
    window: "8:30 PM – 11:00 PM",
    crowdLevel: "Late Iron",
    bestFor: "CyberHub / Golf Course Rd commuters & late shift pros",
    coachNote: "Open till 11:00 PM — finish your full split stress-free.",
  },
];

export const WORKOUT_SPLITS: WorkoutSplit[] = [
  {
    id: "split-ppl",
    title: "6-Day Push / Pull / Legs (Hypertrophy)",
    daysPerWeek: "6 Days / Week",
    level: "Intermediate · Muscle Gain",
    summary:
      "Classic neighborhood iron split rotating chest/shoulders/triceps, back/biceps, and legs twice a week for balanced growth.",
    days: [
      {
        day: "Mon & Thu — Push",
        focus: "Chest, Front/Side Delts & Triceps",
        keyLifts: [
          "Flat & Incline Barbell/Dumbbell Press (4 x 8–10)",
          "Seated Dumbbell Shoulder Press (3 x 10)",
          "Cable Chest Fly + Rope Tricep Pushdown (3 x 12–15)",
        ],
      },
      {
        day: "Tue & Fri — Pull",
        focus: "Lats, Mid-Back, Rear Delts & Biceps",
        keyLifts: [
          "Wide-Grip Lat Pulldown or Assisted Pull-Ups (4 x 10)",
          "Single-Arm Dumbbell Row / Seated Cable Row (4 x 10)",
          "Face Pulls + EZ-Bar Bicep Curls (3 x 12)",
        ],
      },
      {
        day: "Wed & Sat — Legs + Core",
        focus: "Quads, Hamstrings, Glutes & Abs",
        keyLifts: [
          "Barbell Squat or Leg Press (4 x 8–12)",
          "Romanian Deadlift + Leg Curl (3 x 10–12)",
          "Standing Calf Raises + Hanging Knee Raises (3 x 15)",
        ],
      },
    ],
  },
  {
    id: "split-ul",
    title: "4-Day Upper / Lower Strength",
    daysPerWeek: "4 Days / Week",
    level: "All Levels · Busy Professionals",
    summary:
      "High-efficiency 4-day schedule built for Sector 52 office commuters who want maximum strength gains in 55-minute sessions.",
    days: [
      {
        day: "Monday — Upper A",
        focus: "Heavy Bench & Row Focus",
        keyLifts: [
          "Barbell Bench Press (4 x 6–8)",
          "Chest-Supported / Seated Cable Row (4 x 8–10)",
          "Overhead Dumbbell Press + Lateral Raises (3 x 12)",
        ],
      },
      {
        day: "Tuesday — Lower A",
        focus: "Squat Pattern & Core",
        keyLifts: [
          "Back Squat or Goblet Squat (4 x 8)",
          "Walking Dumbbell Lunges (3 x 10/leg)",
          "Seated Leg Curl + Plank Hold (3 sets)",
        ],
      },
      {
        day: "Thursday — Upper B",
        focus: "Incline Press & Vertical Pull",
        keyLifts: [
          "Incline Dumbbell Press (4 x 10)",
          "Lat Pulldown + Rear Delt Cable Fly (4 x 12)",
          "EZ-Bar Curl + Overhead Rope Extension (3 x 12)",
        ],
      },
      {
        day: "Friday — Lower B",
        focus: "Hinge, Glutes & Conditioning",
        keyLifts: [
          "Barbell / Dumbbell Romanian Deadlift (4 x 8)",
          "45° Leg Press + Calf Raises (4 x 12)",
          "15-Min Incline Treadmill Walk (12% incline)",
        ],
      },
    ],
  },
  {
    id: "split-fatloss",
    title: "4-Day Fat Loss & Metabolic Burn",
    daysPerWeek: "4–5 Days / Week",
    level: "All Levels · Weight Management",
    summary:
      "Combines compound resistance circuits with kettlebell conditioning and incline cardio finishers to torch calories while retaining muscle.",
    days: [
      {
        day: "Mon — Upper Strength + Intervals",
        focus: "Chest/Back Supersets + Spin Finish",
        keyLifts: [
          "Incline DB Press superset Seated Row (4 x 12)",
          "Shoulder Press superset Lat Pulldown (3 x 12)",
          "12-Min Spin Bike HIIT (30s hard / 30s easy)",
        ],
      },
      {
        day: "Wed — Lower Strength + Kettlebells",
        focus: "Quads, Glutes & Heart Rate",
        keyLifts: [
          "Goblet Squat + Leg Press (4 x 12)",
          "Kettlebell Swings (4 x 15)",
          "15-Min Brisk Treadmill Incline Walk",
        ],
      },
      {
        day: "Fri — Full Body Circuit",
        focus: "High-Calorie Metabolic Flow",
        keyLifts: [
          "Push-Ups / Machine Chest Press + Cable Row",
          "Step-Ups + Kettlebell Farmer Carries",
          "Core Mountain Climbers + Crunch Finisher",
        ],
      },
    ],
  },
  {
    id: "split-beginner",
    title: "3-Day Beginner Foundation",
    daysPerWeek: "3 Days / Week",
    level: "First-Time Gym Goers",
    summary:
      "Gentle, confidence-building full-body program designed to master posture, breathing, and machine setups in your first 4 weeks.",
    days: [
      {
        day: "Mon, Wed, Fri — Full Body",
        focus: "5 Safe Compound Patterns",
        keyLifts: [
          "Warmup: 8 mins treadmill brisk walk + shoulder circles",
          "Goblet Squat or Leg Press (3 x 12)",
          "Machine Chest Press + Lat Pulldown (3 x 12 each)",
          "Dumbbell Shoulder Press + Plank (3 sets)",
        ],
      },
    ],
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, label: "5 ★", pct: 92 },
  { stars: 4, label: "4 ★", pct: 6 },
  { stars: 3, label: "3 ★", pct: 2 },
  { stars: 2, label: "2 ★", pct: 0 },
  { stars: 1, label: "1 ★", pct: 0 },
] as const;

export const MEMBER_HIGHLIGHTS: ReviewThemeHighlight[] = [
  {
    id: "theme-coaching",
    category: "Coaching & Form",
    title: "Approachable Trainers Who Actually Spot & Correct Form",
    summary:
      "Neighborhood lifters and first-timers highlight supportive floor trainers who help set bench angles, demonstrate cable pulls, and guide safe progression without pushy upsells.",
    ratingLabel: "Most praised by Sector 52 beginners",
  },
  {
    id: "theme-hours",
    category: "Late Evening Access",
    title: "Open Till 11:00 PM — Built Around Gurgaon Commutes",
    summary:
      "Closing at 11 PM gives Golf Course Road, CyberHub, and Sohna Road commuters a solid post-8:30 PM window to train calmly without rushing out before lock-up.",
    ratingLabel: "Open · Closes 11 PM on Google Maps",
  },
  {
    id: "theme-equipment",
    category: "Iron & Cardio Mix",
    title: "Balanced Free Weights, Cable Stacks & Cardio Under One Roof",
    summary:
      "From red incline/decline benches and paired dumbbells to lat pulldowns, functional kettlebells, and treadmills, members get complete strength and conditioning coverage.",
    ratingLabel: "4.9★ across 56 Google reviews",
  },
  {
    id: "theme-vibe",
    category: "Local Community",
    title: "Friendly, Zero-Ego Unisex Neighborhood Floor",
    summary:
      "Located right on Bank Dhani Road near Indian Overseas Bank, Saraswati Kunj II — convenient walking or two-wheeler distance for Wazirabad, Ardee City, and Sector 52 residents.",
    ratingLabel: "Unisex · Beginner Friendly",
  },
];

export const GYM_STANDARDS = [
  {
    step: "01",
    title: "Clean Indoor Gym Shoes Required",
    detail:
      "Carry a separate pair of clean training shoes to keep our black rubber floor grip-safe and mud-free during Gurugram monsoons.",
  },
  {
    step: "02",
    title: "Microfiber Towel & Re-Racking Etiquette",
    detail:
      "Use a workout towel on red leather benches and re-rack dumbbells and Olympic plates after every working set.",
  },
  {
    step: "03",
    title: "Complimentary Day-1 Machine Orientation",
    detail:
      "Never guess a pin setting or squat rack safety catch — ask the floor coach for a 15-minute posture and equipment walkthrough.",
  },
  {
    step: "04",
    title: "Flexible UPI, Cash & Walk-In Trials",
    detail:
      "Try a session on the floor before locking your plan. Zero hidden fees and transparent neighborhood rates at the reception desk.",
  },
];
