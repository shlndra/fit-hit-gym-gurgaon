import { GYM_INFO } from "@/data/gym";
import { forwardToWebhook, generateReferenceId } from "@/lib/store";
import { validatePassRequestPayload } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const result = validatePassRequestPayload(body);

    if (!result.ok || !result.data) {
      return Response.json(
        {
          ok: false,
          error: result.error || "Invalid pass request payload.",
          fieldErrors: result.fieldErrors || {},
        },
        { status: 400 }
      );
    }

    const passId = generateReferenceId("FHG-PAS");
    const submittedAt = new Date().toISOString();
    const {
      customerName,
      phone,
      visitMode,
      preferredShiftLabel,
      paymentMethod,
      fitnessGoal,
      notes,
      items,
      subtotal,
      admissionFee,
      total,
    } = result.data;

    const lines = [
      `Hi Fit hit Gym! New Pass / Trial Lock (${passId})`,
      `Name: ${customerName} (+91 ${phone})`,
      `Visit Type: ${
        visitMode === "walk-in-trial"
          ? "Walk-In Floor Check & Trial"
          : "Direct Reception Desk Enrollment"
      }`,
      `Preferred Shift: ${preferredShiftLabel}`,
      `Primary Goal: ${fitnessGoal}`,
      `Payment at Desk: ${
        paymentMethod === "upi-desk" ? "UPI / Google Pay" : "Cash"
      }`,
      "",
      "Selected Passes:",
      ...items.map(
        (entry) =>
          `- ${entry.name} x ${entry.quantity} = ${
            entry.lineTotal === 0 ? "FREE Trial" : `₹${entry.lineTotal}`
          }`
      ),
      "",
      `Admission Fee: ₹${admissionFee} (Waived)`,
      `Total Payable at Desk: ${total === 0 ? "₹0 (Free Trial)" : `₹${total}`}`,
      ...(notes ? [`Notes: ${notes}`] : []),
    ];

    const whatsappMessage = lines.join("\n");
    const whatsappUrl = `https://wa.me/${
      GYM_INFO.phone.whatsappNumber
    }?text=${encodeURIComponent(whatsappMessage)}`;

    const webhook = await forwardToWebhook("PASS_WEBHOOK_URL", {
      passId,
      submittedAt,
      ...result.data,
    });

    return Response.json({
      ok: true,
      passId,
      submittedAt,
      subtotal,
      admissionFee,
      total,
      whatsappMessage,
      whatsappUrl,
      webhookForwarded: webhook.forwarded,
    });
  } catch {
    return Response.json(
      { ok: false, error: "Unable to process pass lock right now." },
      { status: 500 }
    );
  }
}
