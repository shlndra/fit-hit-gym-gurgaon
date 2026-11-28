"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Activity, ArrowRight, Calculator, Dumbbell, Flame } from "lucide-react";
import { WORKOUT_SPLITS } from "@/data/gym";

export function FitnessCalculators() {
  // Calculator State
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState(26);
  const [heightCm, setHeightCm] = useState(173);
  const [weightKg, setWeightKg] = useState(74);
  const [activityFactor, setActivityFactor] = useState(1.55);
  const [goal, setGoal] = useState<"fat-loss" | "recomp" | "muscle-gain">(
    "recomp"
  );

  // Split Switcher State
  const [activeSplitId, setActiveSplitId] = useState(WORKOUT_SPLITS[0].id);

  const metrics = useMemo(() => {
    const hM = Math.max(1.2, heightCm / 100);
    const bmi = weightKg / (hM * hM);
    let bmiCategory = "Normal";
    if (bmi < 18.5) bmiCategory = "Underweight";
    else if (bmi >= 25 && bmi < 30) bmiCategory = "Overweight";
    else if (bmi >= 30) bmiCategory = "Obese Range";

    // Mifflin-St Jeor BMR
    const bmr =
      10 * weightKg +
      6.25 * heightCm -
      5 * age +
      (gender === "male" ? 5 : -161);
    const maintenance = Math.round(bmr * activityFactor);

    const targetCalories =
      goal === "fat-loss"
        ? Math.max(1350, maintenance - 450)
        : goal === "muscle-gain"
          ? maintenance + 300
          : maintenance - 150;

    const proteinGrams =
      goal === "muscle-gain"
        ? Math.round(weightKg * 1.8)
        : Math.round(weightKg * 1.6);

    return {
      bmi: bmi.toFixed(1),
      bmiCategory,
      maintenance,
      targetCalories,
      proteinGrams,
    };
  }, [gender, age, heightCm, weightKg, activityFactor, goal]);

  const activeSplit = useMemo(
    () =>
      WORKOUT_SPLITS.find((s) => s.id === activeSplitId) || WORKOUT_SPLITS[0],
    [activeSplitId]
  );

  return (
    <div className="space-y-14">
      {/* Workout Split Switcher */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1F2] px-3 py-1 text-xs font-bold text-[#D9232D]">
              <Dumbbell className="h-3.5 w-3.5" />
              Floor Training Blueprints
            </span>
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#111318] sm:text-4xl">
              Weekly Workout Split Explorer
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {WORKOUT_SPLITS.map((split) => (
              <button
                key={split.id}
                type="button"
                onClick={() => setActiveSplitId(split.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeSplitId === split.id
                    ? "bg-[#D9232D] text-white"
                    : "border border-[#E2DFD7] bg-white text-[#484D57] hover:border-[#111318]"
                }`}
              >
                {split.daysPerWeek} · {split.title.split("(")[0].trim()}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E2DFD7] bg-white p-6 shadow-xs lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DFD7] pb-4">
            <div>
              <h3 className="font-display text-2xl font-extrabold uppercase text-[#111318]">
                {activeSplit.title}
              </h3>
              <p className="mt-1 text-sm text-[#484D57]">
                {activeSplit.summary}
              </p>
            </div>
            <span className="rounded-full bg-[#111318] px-3.5 py-1.5 text-xs font-bold text-white">
              {activeSplit.level}
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activeSplit.days.map((d) => (
              <div
                key={d.day}
                className="rounded-2xl border border-[#E2DFD7] bg-[#F7F5F2] p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
                  {d.day}
                </p>
                <p className="mt-1 font-display text-xl font-bold uppercase text-[#111318]">
                  {d.focus}
                </p>
                <ul className="mt-3 space-y-2 text-xs text-[#484D57]">
                  {d.keyLifts.map((lift) => (
                    <li key={lift} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9232D]" />
                      <span>{lift}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive BMI, Calorie & Protein Planner */}
      <section className="grid gap-8 rounded-3xl border border-[#E2DFD7] bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8">
        <div className="space-y-5 lg:col-span-7">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF7F1] px-3 py-1 text-xs font-bold text-[#16794B]">
              <Calculator className="h-3.5 w-3.5" />
              BMI, TDEE &amp; Protein Estimator
            </span>
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#111318]">
              Calculate Daily Calories &amp; Protein Target
            </h2>
            <p className="text-sm text-[#484D57]">
              Estimate your maintenance energy and protein goal before meeting
              our floor trainers on Bank Dhani Road.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#111318]">
                Biological Sex (BMR Formula)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender("male")}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                    gender === "male"
                      ? "border-[#111318] bg-[#111318] text-white"
                      : "border-[#E2DFD7] bg-[#F7F5F2] text-[#484D57]"
                  }`}
                >
                  Male
                </button>
                <button
                  type="button"
                  onClick={() => setGender("female")}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                    gender === "female"
                      ? "border-[#111318] bg-[#111318] text-white"
                      : "border-[#E2DFD7] bg-[#F7F5F2] text-[#484D57]"
                  }`}
                >
                  Female
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#111318]">
                Training Goal
              </label>
              <select
                value={goal}
                onChange={(e) =>
                  setGoal(
                    e.target.value as "fat-loss" | "recomp" | "muscle-gain"
                  )
                }
                className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2 text-sm outline-none focus:border-[#D9232D]"
              >
                <option value="fat-loss">Fat Loss (-450 kcal/day)</option>
                <option value="recomp">Lean Body Recomp (-150 kcal/day)</option>
                <option value="muscle-gain">Muscle Gain (+300 kcal/day)</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 flex justify-between text-xs font-bold text-[#111318]">
                <span>Age</span>
                <span className="tabular-nums text-[#D9232D]">{age} yrs</span>
              </label>
              <input
                type="range"
                min={16}
                max={65}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full accent-[#D9232D]"
              />
            </div>
            <div>
              <label className="mb-1 flex justify-between text-xs font-bold text-[#111318]">
                <span>Height</span>
                <span className="tabular-nums text-[#D9232D]">
                  {heightCm} cm
                </span>
              </label>
              <input
                type="range"
                min={140}
                max={205}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full accent-[#D9232D]"
              />
            </div>
            <div>
              <label className="mb-1 flex justify-between text-xs font-bold text-[#111318]">
                <span>Weight</span>
                <span className="tabular-nums text-[#D9232D]">
                  {weightKg} kg
                </span>
              </label>
              <input
                type="range"
                min={40}
                max={135}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full accent-[#D9232D]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#111318]">
              Weekly Training Frequency
            </label>
            <select
              value={activityFactor}
              onChange={(e) => setActivityFactor(Number(e.target.value))}
              className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
            >
              <option value={1.375}>Light (1–2 gym days / week)</option>
              <option value={1.55}>Moderate (3–5 gym days / week)</option>
              <option value={1.725}>High (6 gym days / active job)</option>
            </select>
          </div>
        </div>

        {/* Result Card */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#111318] p-6 text-white lg:col-span-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E59A2B]">
                Your Daily Blueprint
              </span>
              <Flame className="h-5 w-5 text-[#D9232D]" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-xs text-white/65">Estimated BMI</p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                  {metrics.bmi}
                </p>
                <p className="text-xs font-semibold text-emerald-400">
                  {metrics.bmiCategory}
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-xs text-white/65">Maintenance TDEE</p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                  {metrics.maintenance}
                </p>
                <p className="text-xs text-white/65">kcal / day</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D9232D]/50 bg-[#D9232D]/15 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                    Recommended Daily Intake
                  </p>
                  <p className="font-display text-4xl font-extrabold tabular-nums text-white">
                    {metrics.targetCalories} kcal
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                    Protein Goal
                  </p>
                  <p className="font-display text-3xl font-extrabold tabular-nums text-[#E59A2B]">
                    {metrics.proteinGrams}g / day
                  </p>
                </div>
              </div>
            </div>

            <p className="flex items-start gap-2 text-xs text-white/70">
              <Activity className="mt-0.5 h-4 w-4 shrink-0 text-[#E59A2B]" />
              <span>
                Pair {metrics.proteinGrams}g protein using paneer, soya, eggs,
                dahi, or whey with 3–5 weekly sessions at Fit hit Gym.
              </span>
            </p>
          </div>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#D9232D] px-5 py-3 text-sm font-bold text-white hover:bg-[#B41922]"
          >
            Book Free Floor Orientation &amp; Trial
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
