"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Minus,
  Plus,
  ShieldCheck,
  Ticket,
  Trash2,
  X,
} from "lucide-react";
import { FLOOR_SHIFTS } from "@/data/gym";
import { FITNESS_GOALS } from "@/data/memberships";
import { usePassBag } from "@/components/PassContext";

interface PassConfirmation {
  passId: string;
  total: number;
  whatsappUrl: string;
  whatsappMessage: string;
}

export function PassDrawer() {
  const {
    items,
    isDrawerOpen,
    subtotal,
    closeDrawer,
    addItem,
    updateQuantity,
    removeItem,
    clearBag,
  } = usePassBag();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [visitMode, setVisitMode] = useState<
    "walk-in-trial" | "desk-enrollment"
  >("walk-in-trial");
  const [preferredShiftId, setPreferredShiftId] = useState(FLOOR_SHIFTS[2].id);
  const [paymentMethod, setPaymentMethod] = useState<"upi-desk" | "cash-desk">(
    "upi-desk"
  );
  const [fitnessGoal, setFitnessGoal] = useState(FITNESS_GOALS[0].name);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<PassConfirmation | null>(
    null
  );

  if (!isDrawerOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/pass-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          visitMode,
          preferredShiftId,
          paymentMethod,
          fitnessGoal,
          notes,
          items: items.map((i) => ({ id: i.id, quantity: i.quantity })),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Please check your details.");
        setFieldErrors(data.fieldErrors || {});
        return;
      }

      setConfirmation({
        passId: data.passId,
        total: data.total,
        whatsappUrl: data.whatsappUrl,
        whatsappMessage: data.whatsappMessage,
      });
      clearBag();
    } catch {
      setErrorMsg("Network error while locking your pass. Please call 090157 99676.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Gym Pass and Trial Bag"
    >
      <div className="flex h-full w-full max-w-lg flex-col bg-[#F7F5F2] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2DFD7] bg-[#111318] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <Ticket className="h-5 w-5 text-[#D9232D]" />
            <div>
              <h2 className="font-display text-xl font-bold uppercase tracking-wide">
                Your Gym Pass &amp; Trial Bag
              </h2>
              <p className="text-xs text-white/65">
                Lock rates online · Pay at Bank Dhani Rd reception desk
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              closeDrawer();
            }}
            aria-label="Close Pass Bag"
            className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {confirmation ? (
            <div className="space-y-4 rounded-3xl border border-[#16794B]/30 bg-white p-6">
              <div className="flex items-center gap-3 text-[#16794B]">
                <CheckCircle2 className="h-8 w-8 shrink-0" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider">
                    Pass Reference Locked
                  </p>
                  <p className="font-display text-2xl font-extrabold text-[#111318]">
                    {confirmation.passId}
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#484D57]">
                Show this code at Fit hit Gym reception (Bank Dhani Rd, Near
                Indian Overseas Bank) before 11:00 PM. Zero admission fee applied.
              </p>
              <div className="rounded-2xl bg-[#F7F5F2] p-4 text-xs whitespace-pre-wrap font-mono text-[#111318]">
                {confirmation.whatsappMessage}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#16794B] px-5 py-3 text-sm font-bold text-white hover:bg-[#12623D]"
                >
                  Send Confirmation on WhatsApp
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    closeDrawer();
                  }}
                  className="rounded-full border border-[#E2DFD7] bg-white px-5 py-3 text-sm font-bold text-[#111318]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="space-y-5 rounded-3xl border border-[#E2DFD7] bg-white p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDF1F2] text-[#D9232D]">
                <Ticket className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <p className="font-display text-2xl font-bold uppercase text-[#111318]">
                  Your Pass Bag Is Empty
                </p>
                <p className="text-sm text-[#484D57]">
                  Add a membership tier, 1-day drop-in, or personal training
                  pack to lock your rate for walk-in activation.
                </p>
              </div>
              <div className="grid gap-2 text-left">
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      id: "prog-beginner-kickstart",
                      name: "First 30 Days Beginner Kickstart — Free Trial",
                      subtitle: "Complimentary Day-1 Machine & Form Trial",
                      unitPrice: 0,
                      image: "/images/personal-trainer-floor.jpg",
                    })
                  }
                  className="flex items-center justify-between rounded-2xl border border-[#E2DFD7] bg-[#F7F5F2] px-4 py-3 text-sm font-bold text-[#111318] hover:border-[#D9232D]"
                >
                  <span>+ Add Free Day-1 Trial Pass</span>
                  <span className="text-[#16794B]">₹0</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      id: "tier-3m",
                      name: "Quarterly Transformation (3 Months)",
                      subtitle: "Most Popular · Save ₹498",
                      unitPrice: 3999,
                      image: "/images/hero-gym-floor.jpg",
                    })
                  }
                  className="flex items-center justify-between rounded-2xl border border-[#E2DFD7] bg-[#F7F5F2] px-4 py-3 text-sm font-bold text-[#111318] hover:border-[#D9232D]"
                >
                  <span>+ Add Quarterly Plan (3 Months)</span>
                  <span className="tabular-nums text-[#D9232D]">₹3,999</span>
                </button>
              </div>
              <Link
                href="/memberships"
                onClick={closeDrawer}
                className="inline-block text-sm font-bold text-[#D9232D] hover:underline"
              >
                Compare All 6 Membership Tiers →
              </Link>
            </div>
          ) : (
            <>
              {/* Items List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 rounded-2xl border border-[#E2DFD7] bg-white p-3.5"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#111318]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#111318]">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-[#6C7280]">
                        {item.subtitle}
                      </p>
                      <p className="mt-1 text-sm font-extrabold tabular-nums text-[#D9232D]">
                        {item.unitPrice === 0
                          ? "₹0 (Free Trial)"
                          : `₹${item.unitPrice.toLocaleString("en-IN")}`}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#6C7280] hover:text-[#D9232D]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <div className="inline-flex items-center gap-1 rounded-full border border-[#E2DFD7] bg-[#F7F5F2] px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-1 text-[#111318]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="p-1 text-[#111318]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Summary */}
              <div className="space-y-2 rounded-2xl border border-[#E2DFD7] bg-white p-4 text-sm">
                <div className="flex justify-between text-[#484D57]">
                  <span>Selected Passes Subtotal</span>
                  <span className="font-bold tabular-nums">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between text-[#16794B]">
                  <span>Admission / Registration Fee</span>
                  <span className="font-bold">₹0 (Waived)</span>
                </div>
                <div className="flex justify-between border-t border-[#E2DFD7] pt-2 text-base font-extrabold text-[#111318]">
                  <span>Payable at Reception Desk</span>
                  <span className="tabular-nums text-[#D9232D]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-3xl border border-[#E2DFD7] bg-white p-5"
              >
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setVisitMode("walk-in-trial")}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      visitMode === "walk-in-trial"
                        ? "border-[#D9232D] bg-[#FDF1F2] text-[#B41922]"
                        : "border-[#E2DFD7] bg-[#F7F5F2] text-[#484D57]"
                    }`}
                  >
                    Walk-In Tour &amp; Trial
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisitMode("desk-enrollment")}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      visitMode === "desk-enrollment"
                        ? "border-[#111318] bg-[#111318] text-white"
                        : "border-[#E2DFD7] bg-[#F7F5F2] text-[#484D57]"
                    }`}
                  >
                    Direct Desk Activation
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#111318]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Rohit Sharma"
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
                      Mobile (10-digit) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-[#D9232D]">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#111318]">
                      Preferred Floor Shift
                    </label>
                    <select
                      value={preferredShiftId}
                      onChange={(e) => setPreferredShiftId(e.target.value)}
                      className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                    >
                      {FLOOR_SHIFTS.map((shift) => (
                        <option key={shift.id} value={shift.id}>
                          {shift.name} ({shift.window})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#111318]">
                      Primary Goal
                    </label>
                    <select
                      value={fitnessGoal}
                      onChange={(e) => setFitnessGoal(e.target.value)}
                      className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                    >
                      {FITNESS_GOALS.map((g) => (
                        <option key={g.id} value={g.name}>
                          {g.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#111318]">
                    Desk Payment Preference
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("upi-desk")}
                      className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                        paymentMethod === "upi-desk"
                          ? "border-[#16794B] bg-[#ECF7F1] text-[#16794B]"
                          : "border-[#E2DFD7] bg-[#F7F5F2] text-[#484D57]"
                      }`}
                    >
                      UPI / Google Pay at Desk
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cash-desk")}
                      className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                        paymentMethod === "cash-desk"
                          ? "border-[#16794B] bg-[#ECF7F1] text-[#16794B]"
                          : "border-[#E2DFD7] bg-[#F7F5F2] text-[#484D57]"
                      }`}
                    >
                      Cash at Desk
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#111318]">
                    Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="First time lifting, knee caution, couple inquiry..."
                    className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl bg-[#FDF1F2] px-3 py-2 text-xs font-semibold text-[#B41922]">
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
                    ? "Generating Pass Code..."
                    : "Lock Pass & Generate WhatsApp Slip"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
