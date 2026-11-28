import type { Metadata } from "next";
import { CheckCircle2, Dumbbell } from "lucide-react";
import { EQUIPMENT_INVENTORY } from "@/data/programs";
import { ProgramExplorer } from "@/components/ProgramExplorer";

export const metadata: Metadata = {
  title: "Training Programs, Floor Zones & Equipment Inventory",
  description:
    "Explore 14 strength, fat-loss, cardio, beginner, and personal training tracks at Fit hit Gym, Bank Dhani Road, Sector 52, Gurugram.",
};

export default function ProgramsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6">
      <div className="max-w-3xl space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1F2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D9232D]">
          <Dumbbell className="h-3.5 w-3.5" />
          Sector 52 Iron &amp; Cardio Floor
        </span>
        <h1 className="font-display text-4xl font-extrabold uppercase text-[#111318] sm:text-5xl">
          Training Programs, Floor Tracks &amp; Equipment
        </h1>
        <p className="text-base text-[#484D57]">
          Filter by goal or fitness experience. Most tracks are 100% included
          in every active membership — or lock a 1-day drop-in, 7-day visitor
          pass, or 12-session PT pack directly into your Pass Bag.
        </p>
      </div>

      <ProgramExplorer />

      {/* Equipment Inventory Section */}
      <section className="space-y-6 rounded-3xl border border-[#E2DFD7] bg-white p-6 sm:p-8">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
            Floor Hardware Checklist
          </p>
          <h2 className="font-display text-3xl font-extrabold uppercase text-[#111318]">
            Station-By-Station Equipment Inventory
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {EQUIPMENT_INVENTORY.map((group) => (
            <div
              key={group.zone}
              className="rounded-2xl border border-[#E2DFD7] bg-[#F7F5F2] p-5"
            >
              <h3 className="font-display text-2xl font-bold uppercase text-[#111318]">
                {group.zone}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#484D57]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16794B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
