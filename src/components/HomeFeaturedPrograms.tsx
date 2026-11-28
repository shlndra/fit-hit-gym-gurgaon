"use client";

import { useMemo } from "react";
import { GYM_PROGRAMS } from "@/data/programs";
import { ProgramCard } from "@/components/ProgramCard";

export function HomeFeaturedPrograms() {
  const featured = useMemo(
    () => GYM_PROGRAMS.filter((p) => p.featuredOnHome).slice(0, 6),
    []
  );

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {featured.map((program) => (
        <ProgramCard key={program.id} program={program} />
      ))}
    </div>
  );
}
