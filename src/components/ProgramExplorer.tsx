"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CheckCircle2, Dumbbell, Plus, Search, X } from "lucide-react";
import {
  GYM_PROGRAMS,
  PROGRAM_CATEGORIES,
  type GymProgram,
  type ProgramLevel,
} from "@/data/programs";
import { ProgramCard } from "@/components/ProgramCard";
import { usePassBag } from "@/components/PassContext";

const LEVELS: ("All" | ProgramLevel)[] = ["All", "Beginner", "Intermediate", "All Levels"];

export function ProgramExplorer() {
  const { addItem } = usePassBag();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLevel, setSelectedLevel] = useState<"All" | ProgramLevel>("All");
  const [query, setQuery] = useState("");
  const [inspected, setInspected] = useState<GymProgram | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GYM_PROGRAMS.filter((prog) => {
      if (selectedCategory !== "All" && prog.category !== selectedCategory) {
        return false;
      }
      if (selectedLevel !== "All" && prog.level !== selectedLevel) {
        return false;
      }
      if (!q) return true;
      return (
        prog.title.toLowerCase().includes(q) ||
        prog.subtitle.toLowerCase().includes(q) ||
        prog.summary.toLowerCase().includes(q) ||
        prog.targetMuscles.toLowerCase().includes(q) ||
        prog.equipmentList.some((eq) => eq.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, selectedLevel, query]);

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="space-y-4 rounded-3xl border border-[#E2DFD7] bg-white p-5 shadow-xs">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C7280]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search deadlift, dumbbells, kettlebell, cardio, beginner..."
              className="w-full rounded-2xl border border-[#E2DFD7] bg-[#F7F5F2] py-2.5 pl-10 pr-4 text-sm text-[#111318] outline-none focus:border-[#D9232D]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:col-span-6 lg:justify-end">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6C7280]">
              Level:
            </span>
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  selectedLevel === lvl
                    ? "bg-[#111318] text-white"
                    : "bg-[#F7F5F2] text-[#484D57] hover:bg-[#EFECE6]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 border-t border-[#E2DFD7] pt-3.5">
          {["All", ...PROGRAM_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-[#D9232D] text-white"
                  : "border border-[#E2DFD7] bg-white text-[#484D57] hover:border-[#111318] hover:text-[#111318]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="font-semibold text-[#484D57]">
          Showing{" "}
          <span className="font-extrabold text-[#111318]">
            {filtered.length}
          </span>{" "}
          floor tracks &amp; passes
        </p>
        {(selectedCategory !== "All" || selectedLevel !== "All" || query) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedLevel("All");
              setQuery("");
            }}
            className="text-xs font-bold text-[#D9232D] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#E2DFD7] bg-white p-10 text-center">
          <Dumbbell className="mx-auto h-10 w-10 text-[#D9232D]" />
          <p className="mt-3 font-display text-2xl font-bold uppercase text-[#111318]">
            No Matching Tracks Found
          </p>
          <p className="mt-1 text-sm text-[#484D57]">
            Try clearing your search or switch to All Categories.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prog) => (
            <ProgramCard
              key={prog.id}
              program={prog}
              onInspect={(p) => setInspected(p)}
            />
          ))}
        </div>
      )}

      {/* Program Inspection Modal */}
      {inspected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={inspected.title}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
            <div className="relative aspect-[21/9] w-full bg-[#111318]">
              <Image
                src={inspected.image}
                alt={inspected.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setInspected(null)}
                aria-label="Close program modal"
                className="absolute right-4 top-4 rounded-full bg-black/70 p-2 text-white hover:bg-[#D9232D]"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="absolute bottom-4 left-4 rounded-full bg-[#D9232D] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                {inspected.category} · {inspected.level}
              </span>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h3 className="font-display text-3xl font-extrabold uppercase text-[#111318]">
                  {inspected.title}
                </h3>
                <p className="text-sm font-semibold text-[#D9232D]">
                  {inspected.subtitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#484D57]">
                  {inspected.summary}
                </p>
              </div>

              <div className="grid gap-3 rounded-2xl border border-[#E2DFD7] bg-[#F7F5F2] p-4 text-xs sm:grid-cols-2">
                <div>
                  <p className="font-bold uppercase tracking-wider text-[#6C7280]">
                    Target Focus
                  </p>
                  <p className="mt-1 font-semibold text-[#111318]">
                    {inspected.targetMuscles}
                  </p>
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider text-[#6C7280]">
                    Best Floor Window
                  </p>
                  <p className="mt-1 font-semibold text-[#111318]">
                    {inspected.scheduleWindow}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="font-bold uppercase tracking-wider text-[#6C7280]">
                    Coach Support
                  </p>
                  <p className="mt-1 font-semibold text-[#16794B]">
                    {inspected.coachGuidance}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6C7280]">
                  Floor Stations Used
                </p>
                <ul className="space-y-1.5 text-sm text-[#111318]">
                  {inspected.equipmentList.map((eq) => (
                    <li key={eq} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16794B]" />
                      <span>{eq}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-[#E2DFD7] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      id: inspected.id,
                      name: `${inspected.title} — ${inspected.passLabel}`,
                      subtitle: inspected.duration,
                      unitPrice: inspected.passPrice,
                      image: inspected.image,
                    });
                    setInspected(null);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D9232D] px-6 py-3 text-sm font-bold text-white hover:bg-[#B41922]"
                >
                  <Plus className="h-4 w-4" />
                  {inspected.passPrice === 0
                    ? "Add Free Trial to Pass Bag"
                    : `Lock ${inspected.passLabel} (₹${inspected.passPrice.toLocaleString("en-IN")})`}
                </button>
                <Link
                  href="/memberships"
                  onClick={() => setInspected(null)}
                  className="inline-flex items-center justify-center rounded-full border border-[#111318] px-5 py-3 text-sm font-bold text-[#111318] hover:bg-[#111318] hover:text-white"
                >
                  View Monthly Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
