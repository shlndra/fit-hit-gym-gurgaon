"use client";

import { useState } from "react";
import { CheckCircle2, ExternalLink, Send } from "lucide-react";
import { FLOOR_SHIFTS } from "@/data/gym";
import { FITNESS_GOALS, NEIGHBORHOOD_AREAS } from "@/data/memberships";

interface TrialResponse {
  trialId: string;
  whatsappUrl: string;
  whatsappMessage: string;
}

export function TrialInquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<
    "free-trial" | "membership-quote" | "personal-training" | "buddy-couple"
  >("free-trial");
  const [preferredShift, setPreferredShift] = useState(
    `${FLOOR_SHIFTS[2].name} (${FLOOR_SHIFTS[2].window})`
  );
  const [locality, setLocality] = useState<string>(NEIGHBORHOOD_AREAS[0]);
  const [goal, setGoal] = useState(FITNESS_GOALS[0].name);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<TrialResponse | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/trials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          inquiryType,
          preferredShift,
          locality,
          goal,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Please check your trial booking form.");
        setFieldErrors(data.fieldErrors || {});
        return;
      }
      setConfirmed(data);
    } catch {
      setErrorMsg("Network error. Call reception directly on 090157 99676.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-3xl border border-[#E2DFD7] bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 space-y-1.5">
        <span className="inline-block rounded-full bg-[#FDF1F2] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#D9232D]">
          Walk-In Trial &amp; Desk Callback
        </span>
        <h2 className="font-display text-3xl font-extrabold uppercase text-[#111318]">
          Book a Free Trial Session or PT Consult
        </h2>
        <p className="text-sm text-[#484D57]">
          Lock your complimentary floor visit on Bank Dhani Road, Near Indian
          Overseas Bank (open till 11:00 PM).
        </p>
      </div>

      {confirmed ? (
        <div className="space-y-4 rounded-3xl border border-[#16794B]/30 bg-[#ECF7F1] p-6">
          <div className="flex items-center gap-3 text-[#16794B]">
            <CheckCircle2 className="h-8 w-8 shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider">
                Trial Slot Reserved
              </p>
              <p className="font-display text-2xl font-extrabold text-[#111318]">
                {confirmed.trialId}
              </p>
            </div>
          </div>
          <p className="text-sm text-[#111318]">
            Carry clean indoor training shoes and a water bottle. Mention{" "}
            <strong>{confirmed.trialId}</strong> at reception.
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
              Send on WhatsApp
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="rounded-full border border-[#111318] bg-white px-5 py-3 text-sm font-bold text-[#111318]"
            >
              Book Another Slot
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { id: "free-trial", label: "Free 1-Day Trial" },
              { id: "membership-quote", label: "Membership Rates" },
              { id: "personal-training", label: "Personal Training" },
              { id: "buddy-couple", label: "Couple / Buddy" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  setInquiryType(
                    opt.id as
                      | "free-trial"
                      | "membership-quote"
                      | "personal-training"
                      | "buddy-couple"
                  )
                }
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  inquiryType === opt.id
                    ? "border-[#D9232D] bg-[#D9232D] text-white"
                    : "border-[#E2DFD7] bg-[#F7F5F2] text-[#484D57] hover:border-[#111318]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#111318]">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Verma"
                className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#D9232D]"
              />
              {fieldErrors.name && (
                <p className="mt-1 text-xs text-[#D9232D]">
                  {fieldErrors.name}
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
                placeholder="98XXXXXXXX"
                className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#D9232D]"
              />
              {fieldErrors.phone && (
                <p className="mt-1 text-xs text-[#D9232D]">
                  {fieldErrors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#111318]">
                Preferred Shift
              </label>
              <select
                value={preferredShift}
                onChange={(e) => setPreferredShift(e.target.value)}
                className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
              >
                {FLOOR_SHIFTS.map((shift) => (
                  <option
                    key={shift.id}
                    value={`${shift.name} (${shift.window})`}
                  >
                    {shift.name} ({shift.window})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#111318]">
                Training Goal
              </label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3 py-2.5 text-sm outline-none focus:border-[#D9232D]"
              >
                {FITNESS_GOALS.map((g) => (
                  <option key={g.id} value={g.name}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#111318]">
                Locality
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
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#111318]">
              Email (Optional)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#D9232D]"
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-[#D9232D]">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#111318]">
              When Would You Like To Visit / Training Notes *
            </label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Planning to walk in around 9 PM today after work for a trial workout and quarterly membership quote."
              className="w-full rounded-xl border border-[#E2DFD7] bg-[#F7F5F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#D9232D]"
            />
            {fieldErrors.message && (
              <p className="mt-1 text-xs text-[#D9232D]">
                {fieldErrors.message}
              </p>
            )}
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
            <Send className="h-4 w-4" />
            {submitting
              ? "Booking Trial Slot..."
              : "Reserve Free Trial & Get WhatsApp Pass"}
          </button>
        </form>
      )}
    </div>
  );
}
