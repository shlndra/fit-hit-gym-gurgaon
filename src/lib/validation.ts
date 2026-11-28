import { FLOOR_SHIFTS } from "@/data/gym";
import {
  COACHING_ADDONS,
  FITNESS_GOALS,
  MEMBERSHIP_TIERS,
  NEIGHBORHOOD_AREAS,
} from "@/data/memberships";
import { GYM_PROGRAMS } from "@/data/programs";

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export function sanitizeText(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

export function normalizeIndianPhone(value: unknown): string | null {
  if (typeof value !== "string") return null;
  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return null;
  }
  return digits;
}

export interface PassCatalogItem {
  id: string;
  name: string;
  unitPrice: number;
  kind: "membership" | "program-pass";
}

export function resolvePassCatalogItem(id: string): PassCatalogItem | null {
  const tier = MEMBERSHIP_TIERS.find((t) => t.id === id);
  if (tier) {
    return {
      id: tier.id,
      name: `${tier.name} (${tier.durationLabel})`,
      unitPrice: tier.price,
      kind: "membership",
    };
  }
  const prog = GYM_PROGRAMS.find((p) => p.id === id);
  if (prog) {
    return {
      id: prog.id,
      name: `${prog.title} — ${prog.passLabel}`,
      unitPrice: prog.passPrice,
      kind: "program-pass",
    };
  }
  return null;
}

export interface PassRequestValidated {
  customerName: string;
  phone: string;
  visitMode: "walk-in-trial" | "desk-enrollment";
  preferredShiftId: string;
  preferredShiftLabel: string;
  paymentMethod: "upi-desk" | "cash-desk";
  fitnessGoal: string;
  notes: string;
  items: {
    id: string;
    name: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }[];
  subtotal: number;
  admissionFee: number;
  total: number;
}

export function validatePassRequestPayload(
  body: unknown
): ValidationResult<PassRequestValidated> {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const raw = body as Record<string, unknown>;
  const fieldErrors: Record<string, string> = {};

  const customerName = sanitizeText(raw.customerName, 80);
  if (customerName.length < 2) {
    fieldErrors.customerName = "Please enter your full name.";
  }

  const phone = normalizeIndianPhone(raw.phone);
  if (!phone) {
    fieldErrors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  const visitMode =
    raw.visitMode === "desk-enrollment" ? "desk-enrollment" : "walk-in-trial";

  const shiftId = sanitizeText(raw.preferredShiftId, 40);
  const shiftObj = FLOOR_SHIFTS.find((s) => s.id === shiftId) || FLOOR_SHIFTS[2];

  const paymentMethod =
    raw.paymentMethod === "cash-desk" ? "cash-desk" : "upi-desk";

  const fitnessGoal =
    sanitizeText(raw.fitnessGoal, 80) || "General Strength & Conditioning";
  const notes = sanitizeText(raw.notes, 240);

  const rawItems = Array.isArray(raw.items) ? raw.items : [];
  if (rawItems.length === 0) {
    fieldErrors.items = "Your Pass Bag is empty. Add a plan or trial pass first.";
  }

  const resolvedItems: PassRequestValidated["items"] = [];
  for (const entry of rawItems.slice(0, 8)) {
    if (!entry || typeof entry !== "object") continue;
    const itemId = sanitizeText((entry as Record<string, unknown>).id, 64);
    const qtyRaw = Number((entry as Record<string, unknown>).quantity);
    const quantity = Number.isInteger(qtyRaw)
      ? Math.max(1, Math.min(4, qtyRaw))
      : 1;
    const resolved = resolvePassCatalogItem(itemId);
    if (!resolved) {
      fieldErrors.items = "One or more selected passes could not be verified.";
      continue;
    }
    resolvedItems.push({
      id: resolved.id,
      name: resolved.name,
      quantity,
      unitPrice: resolved.unitPrice,
      lineTotal: resolved.unitPrice * quantity,
    });
  }

  if (resolvedItems.length === 0 && !fieldErrors.items) {
    fieldErrors.items = "Please add at least one valid gym pass or plan.";
  }

  if (Object.keys(fieldErrors).length > 0 || !phone) {
    return {
      ok: false,
      error: "Please fix the highlighted details before confirming.",
      fieldErrors,
    };
  }

  const subtotal = resolvedItems.reduce((acc, row) => acc + row.lineTotal, 0);
  const admissionFee = 0; // Zero admission fee on online lock
  const total = subtotal + admissionFee;

  return {
    ok: true,
    data: {
      customerName,
      phone,
      visitMode,
      preferredShiftId: shiftObj.id,
      preferredShiftLabel: `${shiftObj.name} (${shiftObj.window})`,
      paymentMethod,
      fitnessGoal,
      notes,
      items: resolvedItems,
      subtotal,
      admissionFee,
      total,
    },
  };
}

export interface MembershipValidated {
  customerName: string;
  phone: string;
  tierId: string;
  tierName: string;
  durationLabel: string;
  goalId: string;
  goalName: string;
  coachingId: string;
  coachingName: string;
  shiftId: string;
  shiftLabel: string;
  locality: string;
  startDate: string;
  notes: string;
  basePrice: number;
  coachingTotal: number;
  total: number;
  estimatedSavings: number;
}

export function validateMembershipPayload(
  body: unknown
): ValidationResult<MembershipValidated> {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const raw = body as Record<string, unknown>;
  const fieldErrors: Record<string, string> = {};

  const customerName = sanitizeText(raw.customerName, 80);
  if (customerName.length < 2) {
    fieldErrors.customerName = "Please enter your full name.";
  }

  const phone = normalizeIndianPhone(raw.phone);
  if (!phone) {
    fieldErrors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  const tier = MEMBERSHIP_TIERS.find(
    (t) => t.id === sanitizeText(raw.tierId, 40)
  );
  if (!tier) {
    fieldErrors.tierId = "Select a valid membership plan.";
  }

  const goal =
    FITNESS_GOALS.find((g) => g.id === sanitizeText(raw.goalId, 40)) ||
    FITNESS_GOALS[0];

  const coaching =
    COACHING_ADDONS.find((c) => c.id === sanitizeText(raw.coachingId, 40)) ||
    COACHING_ADDONS[0];

  const shift =
    FLOOR_SHIFTS.find((s) => s.id === sanitizeText(raw.shiftId, 40)) ||
    FLOOR_SHIFTS[2];

  const locality = sanitizeText(raw.locality, 80) || NEIGHBORHOOD_AREAS[0];
  const startDate = sanitizeText(raw.startDate, 32) || "This Week";
  const notes = sanitizeText(raw.notes, 240);

  if (Object.keys(fieldErrors).length > 0 || !phone || !tier) {
    return {
      ok: false,
      error: "Please check your details and selected plan.",
      fieldErrors,
    };
  }

  const coachingMonths =
    tier.id === "tier-trial-day" ? 0 : tier.durationMonths;
  const coachingTotal = coaching.monthlyPrice * coachingMonths;
  const total = tier.price + coachingTotal;
  const estimatedSavings = Math.max(0, tier.compareAtPrice - tier.price);

  return {
    ok: true,
    data: {
      customerName,
      phone,
      tierId: tier.id,
      tierName: tier.name,
      durationLabel: tier.durationLabel,
      goalId: goal.id,
      goalName: goal.name,
      coachingId: coaching.id,
      coachingName: coaching.name,
      shiftId: shift.id,
      shiftLabel: `${shift.name} (${shift.window})`,
      locality,
      startDate,
      notes,
      basePrice: tier.price,
      coachingTotal,
      total,
      estimatedSavings,
    },
  };
}

export interface TrialValidated {
  name: string;
  phone: string;
  email: string;
  inquiryType:
    | "free-trial"
    | "membership-quote"
    | "personal-training"
    | "buddy-couple";
  preferredShift: string;
  locality: string;
  goal: string;
  message: string;
}

export function validateTrialPayload(
  body: unknown
): ValidationResult<TrialValidated> {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid inquiry payload." };
  }

  const raw = body as Record<string, unknown>;
  const fieldErrors: Record<string, string> = {};

  const name = sanitizeText(raw.name, 80);
  if (name.length < 2) {
    fieldErrors.name = "Please enter your name.";
  }

  const phone = normalizeIndianPhone(raw.phone);
  if (!phone) {
    fieldErrors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  const email = sanitizeText(raw.email, 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Please enter a valid email address or leave blank.";
  }

  const validTypes = new Set([
    "free-trial",
    "membership-quote",
    "personal-training",
    "buddy-couple",
  ]);
  const rawType = sanitizeText(raw.inquiryType, 32);
  const inquiryType = (
    validTypes.has(rawType) ? rawType : "free-trial"
  ) as TrialValidated["inquiryType"];

  const preferredShift =
    sanitizeText(raw.preferredShift, 64) || "Evening (5 PM – 11 PM)";
  const locality = sanitizeText(raw.locality, 80) || "Sector 52 / Wazirabad";
  const goal = sanitizeText(raw.goal, 80) || "Strength & Conditioning";
  const message = sanitizeText(raw.message, 400);

  if (message.length < 4) {
    fieldErrors.message = "Share a quick note about your training goal or preferred day.";
  }

  if (Object.keys(fieldErrors).length > 0 || !phone) {
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      name,
      phone,
      email,
      inquiryType,
      preferredShift,
      locality,
      goal,
      message,
    },
  };
}
