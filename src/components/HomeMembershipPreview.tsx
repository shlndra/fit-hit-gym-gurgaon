"use client";

import Link from "next/link";
import { CheckCircle2, Plus } from "lucide-react";
import { MEMBERSHIP_TIERS } from "@/data/memberships";
import { usePassBag } from "@/components/PassContext";

export function HomeMembershipPreview() {
  const { addItem } = usePassBag();
  const showcaseTiers = MEMBERSHIP_TIERS.slice(0, 4);

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {showcaseTiers.map((tier) => (
        <div
          key={tier.id}
          className={`flex flex-col justify-between rounded-3xl border p-6 transition ${
            tier.highlight
              ? "border-[#D9232D] bg-[#1B1E26] shadow-xl ring-1 ring-[#D9232D]/40"
              : "border-white/10 bg-[#171A21]"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#E59A2B]">
                  {tier.durationLabel}
                </p>
                <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                  {tier.name}
                </h3>
              </div>
              {tier.badge && (
                <span className="rounded-full bg-[#D9232D] px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                  {tier.badge}
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-extrabold tabular-nums text-white">
                ₹{tier.price.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-white/45 line-through tabular-nums">
                ₹{tier.compareAtPrice.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="text-xs font-bold text-emerald-400">
              {tier.perMonthDisplay}
            </p>

            <ul className="space-y-2 border-t border-white/10 pt-4 text-xs text-white/80">
              {tier.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E59A2B]" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-2">
            <button
              type="button"
              onClick={() =>
                addItem({
                  id: tier.id,
                  name: `${tier.name} (${tier.durationLabel})`,
                  subtitle: tier.perMonthDisplay,
                  unitPrice: tier.price,
                  image: "/images/hero-gym-floor.jpg",
                })
              }
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                tier.highlight
                  ? "bg-[#D9232D] text-white hover:bg-[#B41922]"
                  : "bg-white text-[#111318] hover:bg-[#D9232D] hover:text-white"
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              Lock Rate in Pass Bag
            </button>
            <Link
              href="/memberships"
              className="text-center text-[11px] font-semibold text-white/65 hover:text-white"
            >
              Customize PT / Shift →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
