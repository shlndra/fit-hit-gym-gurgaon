export type ProgramCategory =
  | "Strength & Hypertrophy"
  | "Fat Loss & HIIT"
  | "Cardio & Conditioning"
  | "Beginner & Ladies Track"
  | "Coaching & Passes";

export type ProgramLevel = "Beginner" | "Intermediate" | "All Levels";

export interface GymProgram {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProgramCategory;
  level: ProgramLevel;
  duration: string;
  scheduleWindow: string;
  equipmentList: string[];
  targetMuscles: string;
  coachGuidance: string;
  image: string;
  summary: string;
  includedInMembership: boolean;
  passPrice: number;
  passLabel: string;
  featuredOnHome?: boolean;
}

export interface EquipmentGroup {
  zone: string;
  items: string[];
}

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  "Strength & Hypertrophy",
  "Fat Loss & HIIT",
  "Cardio & Conditioning",
  "Beginner & Ladies Track",
  "Coaching & Passes",
];

export const GYM_PROGRAMS: GymProgram[] = [
  {
    id: "prog-hypertrophy-iron",
    slug: "classic-hypertrophy-iron-split",
    title: "Classic Hypertrophy & Heavy Iron",
    subtitle: "Barbells, Red Squat Racks & Progressive Overload",
    category: "Strength & Hypertrophy",
    level: "Intermediate",
    duration: "55–75 mins / session",
    scheduleWindow: "6 AM – 11 PM (All Open Floor Hours)",
    equipmentList: [
      "Red steel squat & bench stations",
      "Olympic 20 kg barbells & bumper plates",
      "2.5 kg – 40 kg paired dumbbell rack",
    ],
    targetMuscles: "Full Body Split (Chest, Back, Shoulders, Arms, Legs)",
    coachGuidance: "Spotter & compound bracing feedback on floor",
    image: "/images/hero-gym-floor.jpg",
    summary:
      "Structured Push/Pull/Legs and Upper/Lower strength cycles built around free-weight compounds, incline dumbbell work, and strict progressive tracking.",
    includedInMembership: true,
    passPrice: 199,
    passLabel: "1-Day Drop-In Access",
    featuredOnHome: true,
  },
  {
    id: "prog-deadlift-power",
    slug: "deadlift-and-posterior-chain",
    title: "Posterior Chain & Barbell Strength",
    subtitle: "Deadlifts, Barbell Rows & Hip-Hinge Mechanics",
    category: "Strength & Hypertrophy",
    level: "All Levels",
    duration: "50 mins / session",
    scheduleWindow: "Morning 6–9:30 AM & Evening 5–11 PM",
    equipmentList: [
      "Olympic barbells & rubberized plates",
      "Deadlift floor mats",
      "Hyperextension & leg curl station",
    ],
    targetMuscles: "Hamstrings, Glutes, Erectors, Upper Back & Grip",
    coachGuidance: "Neutral spine & bracing form cues included",
    image: "/images/deadlift-strength-training.jpg",
    summary:
      "Build real everyday strength, posture stability, and lower-back resilience with coached Romanian deadlifts, conventional pulls, and heavy rowing.",
    includedInMembership: true,
    passPrice: 199,
    passLabel: "1-Day Drop-In Access",
    featuredOnHome: true,
  },
  {
    id: "prog-cable-back-arms",
    slug: "cable-precision-and-sculpt",
    title: "Cable Stack Precision & Upper Sculpt",
    subtitle: "Lat Pulldowns, Cable Flys & Arm Isolation",
    category: "Strength & Hypertrophy",
    level: "All Levels",
    duration: "45–60 mins / session",
    scheduleWindow: "6 AM – 11 PM Daily",
    equipmentList: [
      "Dual adjustable cable crossover",
      "Lat pulldown & seated row stack",
      "EZ-curl bar & rope attachments",
    ],
    targetMuscles: "Lats, Rear Delts, Chest Detail, Biceps & Triceps",
    coachGuidance: "Pin-select resistance setup & tempo guidance",
    image: "/images/ez-bar-arms-iron.jpg",
    summary:
      "Constant-tension cable angles and EZ-bar arm finishers engineered to carve back width, shoulder caps, and joint-friendly upper-body volume.",
    includedInMembership: true,
    passPrice: 199,
    passLabel: "1-Day Drop-In Access",
  },
  {
    id: "prog-dumbbell-sculpt",
    slug: "dumbbell-athletic-physique",
    title: "Dumbbell Athletic Physique",
    subtitle: "Unilateral Strength & Symmetry Conditioning",
    category: "Strength & Hypertrophy",
    level: "All Levels",
    duration: "50 mins / session",
    scheduleWindow: "6 AM – 11 PM Daily",
    equipmentList: [
      "Hex dumbbell rack (2.5 kg to 40 kg)",
      "Adjustable red incline & flat benches",
      "Full-length wall mirrors for form checks",
    ],
    targetMuscles: "Shoulders, Upper Chest, Core Anti-Rotation & Arms",
    coachGuidance: "Bilateral balance & safe bench angle coaching",
    image: "/images/dumbbells-rack.jpg",
    summary:
      "Fix left-to-right strength imbalances and build athletic shoulder and chest proportions using structured dumbbell press, row, and lunge progressions.",
    includedInMembership: true,
    passPrice: 199,
    passLabel: "1-Day Drop-In Access",
  },
  {
    id: "prog-metabolic-fatloss",
    slug: "metabolic-kettlebell-fat-loss",
    title: "Metabolic Kettlebell & HIIT Burn",
    subtitle: "High-Output Conditioning for Stubborn Fat Loss",
    category: "Fat Loss & HIIT",
    level: "All Levels",
    duration: "40 mins / session",
    scheduleWindow: "7 AM, 6 PM & 8 PM Floor Slots",
    equipmentList: [
      "Cast-iron kettlebells",
      "Battle ropes & plyometric jump stations",
      "Slam balls & core conditioning mats",
    ],
    targetMuscles: "Total Body Conditioning, Core & Cardiovascular Engine",
    coachGuidance: "Interval pacing & swing hinge supervision",
    image: "/images/functional-kettlebells.jpg",
    summary:
      "Short, relentless 40-minute metabolic circuits pairing kettlebell swings, goblet squats, battle ropes, and core finishers for rapid calorie burn.",
    includedInMembership: true,
    passPrice: 199,
    passLabel: "1-Day Drop-In Access",
    featuredOnHome: true,
  },
  {
    id: "prog-core-shred",
    slug: "core-abs-and-waist-conditioning",
    title: "Core Stability & Waist Conditioning",
    subtitle: "25-Minute Finisher for Posture & Midsection Tone",
    category: "Fat Loss & HIIT",
    level: "Beginner",
    duration: "25–30 mins / session",
    scheduleWindow: "Post-Lift Finisher (All Hours)",
    equipmentList: [
      "Decline ab bench",
      "Hanging leg-raise & captain's chair station",
      "Cable woodchoppers & floor mats",
    ],
    targetMuscles: "Rectus Abdominis, Obliques & Deep Transverse Core",
    coachGuidance: "Pelvic tilt & lower-back-safe ab cues",
    image: "/images/barbell-plates-zone.jpg",
    summary:
      "Pair this focused core block after any upper or cardio day to strengthen lower-back support, tighten your midsection, and improve compound lift bracing.",
    includedInMembership: true,
    passPrice: 199,
    passLabel: "1-Day Drop-In Access",
  },
  {
    id: "prog-cardio-incline",
    slug: "incline-treadmill-endurance",
    title: "Incline Cardio & Stamina Builder",
    subtitle: "Heart-Health, Fat Oxidation & 5K Prep",
    category: "Cardio & Conditioning",
    level: "All Levels",
    duration: "30–45 mins / session",
    scheduleWindow: "6 AM – 11 PM (Cardio Bay)",
    equipmentList: [
      "Commercial incline treadmills",
      "Low-impact elliptical cross-trainers",
      "Digital heart-rate & pace consoles",
    ],
    targetMuscles: "Cardiovascular System, Calves, Glutes & Lower Body",
    coachGuidance: "Zone-2 fat-burn heart-rate pacing tips",
    image: "/images/cable-cardio-floor.jpg",
    summary:
      "Joint-friendly Zone-2 incline walking and structured interval treadmill workouts tailored for Sector 52 walkers, runners, and desk workers.",
    includedInMembership: true,
    passPrice: 199,
    passLabel: "1-Day Drop-In Access",
  },
  {
    id: "prog-spin-sweat",
    slug: "spin-bike-sprint-conditioning",
    title: "Indoor Spin & Leg Conditioning",
    subtitle: "Zero-Impact Knee-Safe HIIT Cycling",
    category: "Cardio & Conditioning",
    level: "All Levels",
    duration: "30–40 mins / session",
    scheduleWindow: "6 AM – 11 PM (Cardio Bay)",
    equipmentList: [
      "Adjustable tension indoor spin bikes",
      "Toe-cage pedals & high-stability frames",
      "Floor fan ventilation",
    ],
    targetMuscles: "Quads, Hamstrings, Calves & VO2 Max Capacity",
    coachGuidance: "Saddle height fitting & cadence drills",
    image: "/images/spin-cardio-bay.jpg",
    summary:
      "High-sweat sprint intervals on smooth flywheel spin cycles — zero knee impact while torching calories on days when joints need a break from pavement running.",
    includedInMembership: true,
    passPrice: 199,
    passLabel: "1-Day Drop-In Access",
    featuredOnHome: true,
  },
  {
    id: "prog-beginner-kickstart",
    slug: "first-30-days-beginner-foundation",
    title: "First 30 Days Beginner Kickstart",
    subtitle: "Zero-Intimidation Onboarding for First-Timers",
    category: "Beginner & Ladies Track",
    level: "Beginner",
    duration: "45 mins / session (3x/wk)",
    scheduleWindow: "Best 9:30 AM – 4:30 PM or Assisted Evenings",
    equipmentList: [
      "Guided selectorized cable machines",
      "Light 2.5 kg – 10 kg dumbbells",
      "Treadmill & mobility mat corner",
    ],
    targetMuscles: "Full Body Posture, Mobility & Safe Movement Patterns",
    coachGuidance: "Hands-on Day-1 machine & form walkthrough",
    image: "/images/barbell-plates-zone.jpg",
    summary:
      "Built for people stepping into a gym for the very first time. Learn every machine seat height, breathing rhythm, and safe starting weight without judgment.",
    includedInMembership: true,
    passPrice: 0,
    passLabel: "Free Day-1 Trial Included",
    featuredOnHome: true,
  },
  {
    id: "prog-ladies-toning",
    slug: "womens-strength-glutes-and-toning",
    title: "Women's Strength, Glutes & Toning",
    subtitle: "Safe, Confident Unisex Floor Coaching",
    category: "Beginner & Ladies Track",
    level: "All Levels",
    duration: "45–55 mins / session",
    scheduleWindow: "Morning 9:30 AM – 4 PM Quiet Hours & All Slots",
    equipmentList: [
      "Smith & squat rack for hip thrusts & squats",
      "Cable kickback ankle straps & bands",
      "Light-to-medium dumbbells & spin bikes",
    ],
    targetMuscles: "Glutes, Core, Posture, Back & Upper-Body Tone",
    coachGuidance: "Supportive floor coach assistance anytime",
    image: "/images/cable-cardio-floor.jpg",
    summary:
      "Targeted glute, core, and upper-body toning sessions designed around sustainable Indian nutrition and confident resistance training on a friendly unisex floor.",
    includedInMembership: true,
    passPrice: 0,
    passLabel: "Book Free Trial Session",
  },
  {
    id: "prog-late-night-pro",
    slug: "late-evening-corporate-decompression",
    title: "Late-Night 9 PM – 11 PM Express Split",
    subtitle: "Designed for Gurgaon Office Commuters",
    category: "Strength & Hypertrophy",
    level: "All Levels",
    duration: "45 mins / express session",
    scheduleWindow: "8:30 PM – 11:00 PM Daily",
    equipmentList: [
      "Full floor access till 11:00 PM sharp",
      "Superset-ready cable + dumbbell bays",
      "Cardio cooldown treadmills",
    ],
    targetMuscles: "Upper/Lower Alternation + Stress-Relief Conditioning",
    coachGuidance: "Fast 45-min superset blueprint for late lifters",
    image: "/images/barbell-plates-zone.jpg",
    summary:
      "Stuck in CyberHub or Sohna Road traffic till 8 PM? Hit an unbroken 45-minute superset workout between 8:30 PM and 11 PM with zero morning rush.",
    includedInMembership: true,
    passPrice: 199,
    passLabel: "1-Day Drop-In Access",
  },
  {
    id: "prog-pt-12pack",
    slug: "personal-training-12-sessions",
    title: "1-on-1 Personal Training (12 Sessions)",
    subtitle: "Dedicated Coach, Custom Split & Weekly Body Check",
    category: "Coaching & Passes",
    level: "All Levels",
    duration: "60 mins / coached session",
    scheduleWindow: "Flexible Mutual Slot (6 AM – 11 PM)",
    equipmentList: [
      "Priority access across all floor bays",
      "Weekly body-composition & measurement check",
      "Personalized home-kitchen macro plan",
    ],
    targetMuscles: "Tailored to Fat Loss, Muscle Gain, or Post-Injury Rehab",
    coachGuidance: "100% dedicated 1-on-1 spotter & rep-by-rep coaching",
    image: "/images/personal-trainer-floor.jpg",
    summary:
      "Accelerate results with 12 one-on-one coached sessions per month, real-time form correction, accountability check-ins, and sustainable Indian meal guidance.",
    includedInMembership: false,
    passPrice: 4500,
    passLabel: "PT 12-Session Pack",
    featuredOnHome: true,
  },
  {
    id: "prog-weekly-guest-pass",
    slug: "seven-day-visitor-and-trial-pass",
    title: "7-Day Guest & Trial Pass",
    subtitle: "For Gurgaon Visitors, PG Newcomers & Floor Testers",
    category: "Coaching & Passes",
    level: "All Levels",
    duration: "7 Consecutive Days",
    scheduleWindow: "6 AM – 11 PM Access",
    equipmentList: [
      "Full free-weight, cable & cardio floor",
      "Day-1 machine orientation included",
      "100% adjustable if upgrading to Quarterly+",
    ],
    targetMuscles: "All Training Zones Included",
    coachGuidance: "Floor trainer onboarding on Day 1",
    image: "/images/spin-cardio-bay.jpg",
    summary:
      "Staying in Sector 52 / Wazirabad for a week or want to test our evening vibe for 7 days straight? Grab a 7-day full-floor pass with zero long-term commitment.",
    includedInMembership: false,
    passPrice: 599,
    passLabel: "7-Day Full Access",
  },
  {
    id: "prog-day-dropin",
    slug: "single-day-drop-in-pass",
    title: "Single-Day Iron Drop-In Pass",
    subtitle: "Walk In Till 11 PM · Pay at Desk via UPI or Cash",
    category: "Coaching & Passes",
    level: "All Levels",
    duration: "1 Full Session",
    scheduleWindow: "Any Shift (6 AM – 11 PM)",
    equipmentList: [
      "Free weights, racks, cables & cardio",
      "Clean changing & drinking water access",
    ],
    targetMuscles: "Full Gym Access",
    coachGuidance: "Basic floor safety & machine check",
    image: "/images/dumbbells-rack.jpg",
    summary:
      "Need a single heavy workout session while visiting Gurugram or traveling? Lock a Single-Day Pass online and verify via UPI or cash at the Bank Dhani Rd desk.",
    includedInMembership: false,
    passPrice: 199,
    passLabel: "1-Day Pass",
  },
];

export const EQUIPMENT_INVENTORY: EquipmentGroup[] = [
  {
    zone: "Free Weights & Benches",
    items: [
      "Red Flat, Incline & Decline Weight Benches",
      "Paired Dumbbells (2.5 kg to 40 kg)",
      "Olympic Straight Barbells & EZ-Curl Bars",
      "Squat Rack & Smith Machine Frame",
    ],
  },
  {
    zone: "Plate-Loaded & Cable Stations",
    items: [
      "Lat Pulldown & Seated Cable Row Towers",
      "Dual Adjustable Cable Crossover",
      "45° Angled Leg Press & Calf Raise Block",
      "Pec Deck Fly & Rear Delt Machine",
      "Seated Leg Extension & Hamstring Curl",
    ],
  },
  {
    zone: "Cardio & Functional Turf",
    items: [
      "Commercial Motorized Incline Treadmills",
      "Elliptical Cross-Trainers & Indoor Spin Bikes",
      "Cast-Iron Kettlebells & Battle Ropes",
      "Pull-Up Rig, Parallel Dip Bars & Ab Benches",
    ],
  },
];
