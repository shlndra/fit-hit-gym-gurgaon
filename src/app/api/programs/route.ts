import { NextRequest } from "next/server";
import { connection } from "next/server";
import { GYM_PROGRAMS, PROGRAM_CATEGORIES } from "@/data/programs";

export async function GET(request: NextRequest) {
  await connection();
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category")?.trim() || "";
  const level = searchParams.get("level")?.trim() || "";
  const query = searchParams.get("q")?.trim().toLowerCase() || "";

  let filtered = GYM_PROGRAMS;

  if (category && category !== "All") {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (level && level !== "All") {
    filtered = filtered.filter((p) => p.level === level);
  }

  if (query) {
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.summary.toLowerCase().includes(query) ||
        p.targetMuscles.toLowerCase().includes(query) ||
        p.equipmentList.some((eq) => eq.toLowerCase().includes(query))
    );
  }

  return Response.json({
    ok: true,
    total: filtered.length,
    categories: PROGRAM_CATEGORIES,
    items: filtered,
  });
}
