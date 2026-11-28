"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FLOOR_SHIFTS } from "@/data/gym";
import {
  COACHING_ADDONS,
  FITNESS_GOALS,
  MEMBERSHIP_TIERS,
  NEIGHBORHOOD_AREAS,
} from "@/data/memberships";
import { usePassBag } from "@/components/PassContext";

interface MembershipResponse {
  membershipId: string;
  basePrice: number;
  coachingTotal: number;
  total: number;
  estimatedSavings: number;
  whatsappUrl: string;
  whatsappMessage: string;
}

export function MembershipBuilder() {
  const { addItem } = usePassBag();
  const [selectedTierId, setSelectedTierId] = useState(MEMBERSHIP_TIERS[1].id);
  const [selectedGoalId, setSelectedGoalId] = useState(FITNESS_GOALS[0].id);
  const [selectedCoachingId, setSelectedCoachingId] = useState(
    COACHING_ADDONS[0].id
  );
  const [selectedShiftId, setSelectedShiftId] = useState(FLOOR_SHIFTS[2].id);
  const [locality, setLocality] = useState<string>(NEIGHBORHOOD_AREAS[0]);
  const [startDate, setStartDate] = useState("Tomorrow");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<MembershipResponse | null>(null);

  const selectedTier = useMemo(
    () =>
      MEMBERSHIP_TIERS.find((t) => t.id === selectedTierId) ||
      MEMBERSHIP_TIERS[1],
    [selectedTierId]
  );

  const selectedCoaching = useMemo(
    () =>
      COACHING_ADDONS.find((c) => c.id === selectedCoachingId) ||
      COACHING_ADDONS[0],
    [selectedCoachingId]
  );

  const coachingMonths =
    selectedTier.id === "tier-trial-day" ? 0 : selectedTier.durationMonths;
  const coachingTotal = selectedCoaching.monthlyPrice * coachingMonths;
  const grandTotal = selectedTier.price + coachingTotal;
  const estimatedSavings = Math.max(
    0,
    selectedTier.compareAtPrice - selectedTier.price
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/memberships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          tierId: selectedTierId,
          goalId: selectedGoalId,
          coachingId: selectedCoachingId,
          shiftId: selectedShiftId,
          locality,
          startDate,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Please review your membership details.");
        setFieldErrors(data.fieldErrors || {});
        return;
      }
      setConfirmed(data);
    } catch {
      setErrorMsg("Unable to submit right now. Please call 090157 99676.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-12">
      {/* Transparent Membership Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MEMBERSHIP_TIERS.map((tier) => {
          const isSelected = tier.id === selectedTierId;
          return (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 transition ${
                tier.highlight
                  ? "border-[#D9232D] bg-[#111318] text-white shadow-lg"
                  : isSelected
                    ? "border-[#D9232D] bg-white shadow-md"
                    : "border-[#E2DFD7] bg-white shadow-xs"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className={`text-xs font-bold uppercase tracking-wider ${
                        tier.highlight ? "text-[#E59A2B]" : "text-[#D9232D]"
                      }`}
                    >
                      {tier.durationLabel}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold uppercase">
                      {tier.name}
                    </h3>
                  </div>
                  {tier.badge && (
                    <span className="rounded-full bg-[#D9232D] px-3 py-1 text-[11px] font-bold text-white">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-extrabold tabular-nums">
                    ₹{tier.price.toLocaleString("en-IN")}
                  </span>
                  <span
                    className={`text-xs line-through tabular-nums ${
                      tier.highlight ? "text-white/50" : "text-[#6C7280]"
                    }`}
                  >
                    ₹{tier.compareAtPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <p
                  className={`text-xs font-bold ${
                    tier.highlight ? "text-emerald-400" : "text-[#16794B]"
                  }`}
                >
                  {tier.perMonthDisplay}
                </p>

                <p
                  className={`text-sm leading-relaxed ${
                    tier.highlight ? "text-white/80" : "text-[#484D57]"
                  }`}
                >
                  {tier.description}
                </p>

                <ul className="space-y-2 border-t border-current/15 pt-4 text-xs">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <CheckCircle2
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          tier.highlight ? "text-[#E59A2B]" : "text-[#16794B]"
                        }`}
                      />
                      <span
                        className={
                          tier.highlight ? "text-white/90" : "text-[#111318]"
                        }
                      >
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`rounded-full px-4 py-2.5 text-xs font-bold transition ${
                    isSelected
                      ? "bg-[#D9232D] text-white"
                      : tier.highlight
                        ? "bg-white text-[#111318] hover:bg-[#EFECE6]"
                        : "bg-[#111318] text-white hover:bg-[#D9232D]"
                  }`}
                >
                  {isSelected ? "Selected Below" : "Configure Plan"}
                </button>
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
                  className={`inline-flex items-center justify-center gap-1 rounded-full border px-3 py-2.5 text-xs font-bold transition ${
                    tier.highlight
                      ? "border-white/25 text-white hover:bg-white/10"
                      : "border-[#E2DFD7] text-[#111318] hover:border-[#111318]"
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Pass Bag
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Custom Membership Configurator */}
      <div className="grid gap-8 rounded-3xl border border-[#E2DFD7] bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8">
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1F2] px-3 py-1 text-xs font-bold text-[#D9232D]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Rate Lock Builder
            </span>
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#111318]">
              Customize Your Plan &amp; Preferred Shift
            </h2>
            <p className="text-sm text-[#484D57]">
              Pair your base membership with your training goal, coaching level,
              and shift timing. Generate a reception lock slip with zero hidden
              joining fees.
            </p>
          </div>

          {confirmed ? (
            <div className="space-y-4 rounded-3xl border border-[#16794B]/30 bg-[#ECF7F1] p-6">
              <div className="flex items-center gap-3 text-[#16794B]">
                <CheckCircle2 className="h-8 w-8 shrink-0" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider">
                    Membership Lock Created
                  </p>
                  <p className="font-display text-2xl font-extrabold text-[#111318]">
                    {confirmed.membershipId}
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#111318]">
                Verified total at Bank Dhani Rd reception:{" "}
                <strong className="tabular-nums">
                  ₹{confirmed.total.toLocaleString("en-IN")}
                </strong>{" "}
                {confirmed.estimatedSavings > 0 &&
                  `(Saving ₹${confirmed.estimatedSavings.toLocaleString("en-IN")})`}
                .
              </p>
              <div className="rounded-2xl bg-white p-4 font-mono text-xs whitespace-pre-wrap text-[#111318]">
                {confirmed.whatsappMessage}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={confirmed.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#16794B] px-5 py-3 text-sm font-bold text-white hover:bg-[#12623D]"
                >
                  Confirm on WhatsApp
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmed(null)}
                  className="rounded-full border border-[#111318] bg-white px-5 py-3 text-sm font-bold text-[#111318]"
                >
                  Configure Another Plan
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Step 1: Goal */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6C7280]">
                  1. Training Goal Track
                </label>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {FITNESS_GOALS.map((goal) => (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoalId(goal.id)}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        selectedGoalId === goal.id
                          ? "border-[#D9232D] bg-[#FDF1F2]"
                          : "border-[#E2DFD7] bg-[#F7F5F2] hover:border-[#111318]"
                      }`}
                    >
                      <p className="text-sm font-bold text-[#111318]">
                        {goal.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#484D57]">
                        {goal.tagline}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Coaching */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6C7280]">
                  2. Coaching Level
                </label>
                <div className="grid gap-2.5">
                  {COACHING_ADDONS.map((coach) => (
                    <button
                      key={coach.id}
                      type="button"
                      onClick={() => setSelectedCoachingId(coach.id)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                        selectedCoachingId === coach.id
                          ? "border-[#111318] bg-[#111318] text-white"
                          : "border-[#E2DFD7] bg-[#F7F5F2] text-[#111318] hover:border-[#111318]"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold">{coach.name}</p>
                        <p
                          className={`text-xs ${
                            selectedCoachingId === coach.id
                              ? "text-white/75"
                              : "text-[#484D57]"
                          }`}
                        >
                          {coach.summary}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-extrabold tabular-nums">
                        {coach.monthlyPrice === 0
                          ? "FREE"
                          : `+₹${coach.monthlyPrice.toLocaleString("en-IN")}/mo`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Shift & Neighborhood */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#111318]">
                    Preferred Shift
                  </label>
                  <select
                    value={selectedShiftId}
                    onChange={(e) => setSelectedShiftId(e.target.value)}
                    className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                  >
                    {FLOOR_SHIFTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.window})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#111318]">
                    Neighborhood
                  </label>
                  <select
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                  >
                    {NEIGHBORHOOD_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#111318]">
                    Target Start
                  </label>
                  <select
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                  >
                    <option value="Today Evening">Today (Till 11 PM)</option>
                    <option value="Tomorrow Morning">Tomorrow Morning</option>
                    <option value="This Week">This Week</option>
                    <option value="1st of Next Month">1st of Next Month</option>
                  </select>
                </div>
              </div>

              {/* Step 4: Details */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#111318]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ankit Yadav"
                    className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                  />
                  {fieldErrors.customerName && (
                    <p className="mt-1 text-xs text-[#D9232D]">
                      {fieldErrors.customerName}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#111318]">
                    10-Digit Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="90XXXXXXXX"
                    className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1 text-xs text-[#D9232D]">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#111318]">
                  Additional Request (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Student ID, buddy name, shoulder/knee rehab note..."
                  className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-[#FDF1F2] px-3.5 py-2 text-xs font-semibold text-[#B41922]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D9232D] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#B41922] disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4" />
                {submitting
                  ? "Verifying Plan..."
                  : "Lock Membership Quote & Send to WhatsApp"}
              </button>
            </form>
          )}
        </div>

        {/* Live Summary Panel */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#111318] p-6 text-white lg:col-span-5">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E59A2B]">
                Live Plan Breakdown
              </p>
              <h3 className="mt-1 font-display text-3xl font-extrabold uppercase">
                {selectedTier.name}
              </h3>
              <p className="text-xs text-white/70">
                {selectedTier.durationLabel} · {selectedTier.perMonthDisplay}
              </p>
            </div>

            <div className="space-y-2.5 border-y border-white/15 py-4 text-sm">
              <div className="flex justify-between">
                <span className="text-white/75">Base Membership</span>
                <span className="font-bold tabular-nums">
                  ₹{selectedTier.price.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/75">
                  Coaching ({selectedCoaching.name})
                </span>
                <span className="font-bold tabular-nums">
                  {coachingTotal === 0
                    ? "FREE"
                    : `₹${coachingTotal.toLocaleString("en-IN")}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/75">Admission / Card Fee</span>
                <span className="font-bold text-emerald-400">₹0 (Waived)</span>
              </div>
              {estimatedSavings > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Multi-Month Savings</span>
                  <span className="font-bold tabular-nums">
                    -₹{estimatedSavings.toLocaleString("en-IN")}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-sm font-bold text-white/80">
                Estimated Desk Total
              </span>
              <span className="font-display text-4xl font-extrabold tabular-nums text-[#E59A2B]">
                ₹{grandTotal.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="mt-8 space-y-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/75">
            <p className="font-bold text-white">
              Transparent Neighborhood Policy
            </p>
            <p>
              Pay nothing online — lock your preferred rate here, tour our Bank
              Dhani Road floor till 11 PM, and confirm via UPI / Cash at desk.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
