"use client";

import Image from "next/image";
import { Clock, Dumbbell, Eye, Plus, UserCheck } from "lucide-react";
import type { GymProgram } from "@/data/programs";
import { usePassBag } from "@/components/PassContext";

export function ProgramCard({
  program,
  onInspect,
}: {
  program: GymProgram;
  onInspect?: (prog: GymProgram) => void;
}) {
  const { addItem } = usePassBag();

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#E2DFD7] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#D9232D]/45 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111318]">
        <Image
          src={program.image}
          alt={program.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#111318]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
            {program.category}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
              program.level === "Beginner"
                ? "bg-[#16794B] text-white"
                : program.level === "Intermediate"
                  ? "bg-[#D9232D] text-white"
                  : "bg-white/95 text-[#111318]"
            }`}
          >
            {program.level}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold uppercase leading-tight text-[#111318]">
            {program.title}
          </h3>
          <p className="text-xs font-semibold text-[#D9232D]">
            {program.subtitle}
          </p>
          <p className="text-sm leading-relaxed text-[#484D57]">
            {program.summary}
          </p>
        </div>

        <div className="space-y-3 border-t border-[#E2DFD7] pt-3.5 text-xs text-[#484D57]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#111318]">
              <Clock className="h-3.5 w-3.5 text-[#D9232D]" />
              {program.duration}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#16794B]">
              <UserCheck className="h-3.5 w-3.5" />
              {program.includedInMembership ? "Included in Plans" : "Standalone Pack"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() =>
                addItem({
                  id: program.id,
                  name: `${program.title} — ${program.passLabel}`,
                  subtitle: program.duration,
                  unitPrice: program.passPrice,
                  image: program.image,
                })
              }
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#111318] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#D9232D]"
            >
              <Plus className="h-3.5 w-3.5" />
              {program.passPrice === 0
                ? "Add Free Trial"
                : `Add ${program.passLabel} (₹${program.passPrice.toLocaleString("en-IN")})`}
            </button>
            {onInspect && (
              <button
                type="button"
                onClick={() => onInspect(program)}
                aria-label={`Inspect ${program.title}`}
                className="inline-flex items-center justify-center gap-1 rounded-full border border-[#E2DFD7] bg-[#F7F5F2] px-3.5 py-2.5 text-xs font-bold text-[#111318] hover:border-[#111318]"
              >
                <Eye className="h-3.5 w-3.5" />
                Details
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function EquipmentMiniBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-1.5 text-xs font-semibold text-[#111318]">
      <Dumbbell className="h-3.5 w-3.5 text-[#D9232D]" />
      {label}
    </span>
  );
}
