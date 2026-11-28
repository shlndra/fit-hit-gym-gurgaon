import { GYM_INFO } from "@/data/gym";
import { forwardToWebhook, generateReferenceId } from "@/lib/store";
import { validateMembershipPayload } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const result = validateMembershipPayload(body);

    if (!result.ok || !result.data) {
      return Response.json(
        {
          ok: false,
          error: result.error || "Invalid membership request.",
          fieldErrors: result.fieldErrors || {},
        },
        { status: 400 }
      );
    }

    const membershipId = generateReferenceId("FHG-MEM");
    const submittedAt = new Date().toISOString();
    const d = result.data;

    const lines = [
      `Hi Fit hit Gym! New Membership Plan Request (${membershipId})`,
      `Name: ${d.customerName} (+91 ${d.phone})`,
      `Plan: ${d.tierName} (${d.durationLabel})`,
      `Goal Track: ${d.goalName}`,
      `Coaching: ${d.coachingName}`,
      `Preferred Shift: ${d.shiftLabel}`,
      `Area: ${d.locality}`,
      `Target Start: ${d.startDate}`,
      `Base Plan: ₹${d.basePrice}`,
      ...(d.coachingTotal > 0 ? [`Coaching Add-on: ₹${d.coachingTotal}`] : []),
      `Estimated Desk Total: ₹${d.total}`,
      ...(d.estimatedSavings > 0
        ? [`Savings vs Monthly Rate: ₹${d.estimatedSavings}`]
        : []),
      ...(d.notes ? [`Notes: ${d.notes}`] : []),
    ];

    const whatsappMessage = lines.join("\n");
    const whatsappUrl = `https://wa.me/${
      GYM_INFO.phone.whatsappNumber
    }?text=${encodeURIComponent(whatsappMessage)}`;

    const webhook = await forwardToWebhook("MEMBERSHIP_WEBHOOK_URL", {
      membershipId,
      submittedAt,
      ...d,
    });

    return Response.json({
      ok: true,
      membershipId,
      submittedAt,
      basePrice: d.basePrice,
      coachingTotal: d.coachingTotal,
      total: d.total,
      estimatedSavings: d.estimatedSavings,
      whatsappMessage,
      whatsappUrl,
      webhookForwarded: webhook.forwarded,
    });
  } catch {
    return Response.json(
      { ok: false, error: "Unable to create membership request right now." },
      { status: 500 }
    );
  }
}
