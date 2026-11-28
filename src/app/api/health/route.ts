import { connection } from "next/server";
import { GYM_INFO } from "@/data/gym";

export async function GET() {
  await connection();
  return Response.json({
    ok: true,
    service: GYM_INFO.name,
    location: GYM_INFO.address.short,
    closesAt: "11:00 PM IST",
    timestamp: new Date().toISOString(),
  });
}
