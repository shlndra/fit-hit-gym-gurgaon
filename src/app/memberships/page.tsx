import type { Metadata } from "next";
import { ShieldCheck, Ticket } from "lucide-react";
import { MembershipBuilder } from "@/components/MembershipBuilder";

export const metadata: Metadata = {
  title: "Membership Plans, Couple Passes & Personal Training",
  description:
    "Compare transparent Monthly, Quarterly, Half-Yearly, Annual, and Buddy gym plans at Fit hit Gym, Sector 52, Gurugram. Zero hidden admission fee.",
};

export default function MembershipsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1F2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D9232D]">
            <Ticket className="h-3.5 w-3.5" />
            Zero Admission Fee · UPI &amp; Cash at Desk
          </span>
          <h1 className="font-display text-4xl font-extrabold uppercase text-[#111318] sm:text-5xl">
            Memberships, Buddy Passes &amp; PT Packs
          </h1>
          <p className="text-base text-[#484D57]">
            Straightforward neighborhood pricing with full access till 11:00 PM.
            Lock your preferred plan online and complete activation at our Bank
            Dhani Road reception desk after touring the floor.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-2xl border border-[#16794B]/25 bg-[#ECF7F1] px-4 py-2.5 text-xs font-bold text-[#16794B]">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          First-Time Visitors Eligible for Free Trial Tour
        </div>
      </div>

      <MembershipBuilder />
    </div>
  );
}
