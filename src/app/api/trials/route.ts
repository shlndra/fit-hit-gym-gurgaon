import { GYM_INFO } from "@/data/gym";
import { forwardToWebhook, generateReferenceId } from "@/lib/store";
import { validateTrialPayload } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const result = validateTrialPayload(body);

    if (!result.ok || !result.data) {
      return Response.json(
        {
          ok: false,
          error: result.error || "Invalid trial request payload.",
          fieldErrors: result.fieldErrors || {},
        },
        { status: 400 }
      );
    }

    const trialId = generateReferenceId("FHG-TRL");
    const submittedAt = new Date().toISOString();
    const {
      name,
      phone,
      email,
      inquiryType,
      preferredShift,
      locality,
      goal,
      message,
    } = result.data;

    const typeLabels = {
      "free-trial": "Complimentary 1-Day Gym Trial",
      "membership-quote": "Membership & Couple Rate Check",
      "personal-training": "1-on-1 Personal Training Consultation",
      "buddy-couple": "Buddy / Couple Plan Walk-In",
    } as const;

    const lines = [
      `Hi Fit hit Gym! New Trial / Walk-In Request (${trialId})`,
      `Name: ${name} (+91 ${phone})`,
      `Request Type: ${typeLabels[inquiryType]}`,
      `Preferred Timing: ${preferredShift}`,
      `Fitness Goal: ${goal}`,
      `Neighborhood: ${locality}`,
      ...(email ? [`Email: ${email}`] : []),
      `Note: ${message}`,
    ];

    const whatsappMessage = lines.join("\n");
    const whatsappUrl = `https://wa.me/${
      GYM_INFO.phone.whatsappNumber
    }?text=${encodeURIComponent(whatsappMessage)}`;

    const webhook = await forwardToWebhook("TRIAL_WEBHOOK_URL", {
      trialId,
      submittedAt,
      ...result.data,
    });

    return Response.json({
      ok: true,
      trialId,
      submittedAt,
      whatsappMessage,
      whatsappUrl,
      webhookForwarded: webhook.forwarded,
    });
  } catch {
    return Response.json(
      { ok: false, error: "Unable to submit trial request right now." },
      { status: 500 }
    );
  }
}
