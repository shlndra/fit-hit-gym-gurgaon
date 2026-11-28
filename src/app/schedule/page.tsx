import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { FLOOR_SHIFTS, GYM_INFO } from "@/data/gym";
import { FitnessCalculators } from "@/components/FitnessCalculators";
import { GymStatusBadge } from "@/components/GymStatusBadge";

export const metadata: Metadata = {
  title: "Gym Timings, Weekly Workout Splits & Calorie Calculator",
  description:
    "Check open floor timings till 11 PM, quiet vs peak hours, 6-day Push/Pull/Legs splits, and BMI/TDEE/protein calculators at Fit hit Gym Sector 52.",
};

export default function SchedulePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-3">
          <GymStatusBadge />
          <h1 className="font-display text-4xl font-extrabold uppercase text-[#111318] sm:text-5xl">
            Floor Timings, Workout Splits &amp; Macro Tools
          </h1>
          <p className="text-base text-[#484D57]">
            {GYM_INFO.hours.monSat}. {GYM_INFO.hours.sundayNote}
          </p>
        </div>
      </div>

      {/* Shift Cards */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D9232D]">
          <Clock className="h-4 w-4" />
          Daily Floor Flow &amp; Crowd Guide
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FLOOR_SHIFTS.map((shift) => (
            <div
              key={shift.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E2DFD7] bg-white p-5 shadow-xs"
            >
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-[#F7F5F2] px-3 py-1 text-[11px] font-bold text-[#111318]">
                  {shift.crowdLevel}
                </span>
                <p className="font-display text-2xl font-extrabold uppercase text-[#111318]">
                  {shift.name}
                </p>
                <p className="text-sm font-bold text-[#D9232D]">
                  {shift.window}
                </p>
                <p className="text-xs leading-relaxed text-[#484D57]">
                  {shift.bestFor}
                </p>
              </div>
              <p className="mt-4 border-t border-[#E2DFD7] pt-3 text-xs font-semibold text-[#16794B]">
                {shift.coachNote}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FitnessCalculators />
    </div>
  );
}
