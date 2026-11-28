import crypto from "node:crypto";

export function generateReferenceId(
  prefix: "FHG-PAS" | "FHG-MEM" | "FHG-TRL"
): string {
  const randomCode = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${randomCode}`;
}

export async function forwardToWebhook(
  webhookEnvName: "PASS_WEBHOOK_URL" | "MEMBERSHIP_WEBHOOK_URL" | "TRIAL_WEBHOOK_URL",
  payload: Record<string, unknown>
): Promise<{ forwarded: boolean }> {
  const url = process.env[webhookEnvName];
  if (!url) {
    return { forwarded: false };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4500),
    });
    return { forwarded: res.ok };
  } catch {
    return { forwarded: false };
  }
}
