"use client";

import { useSyncExternalStore } from "react";

type StatusSnapshot = "server" | "open" | "closing-soon" | "closed";

function getIstSnapshot(): StatusSnapshot {
  const hourStr = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    hour12: false,
  }).format(new Date());
  const hour = Number.parseInt(hourStr, 10);
  if (hour >= 22 && hour < 23) return "closing-soon";
  if (hour >= 6 && hour < 23) return "open";
  return "closed";
}

function getServerSnapshot(): StatusSnapshot {
  return "server";
}

function subscribe(callback: () => void) {
  const id = setInterval(callback, 60_000);
  return () => clearInterval(id);
}

export function GymStatusBadge({ compact = false }: { compact?: boolean }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getIstSnapshot,
    getServerSnapshot
  );

  const isOpen = snapshot === "open" || snapshot === "closing-soon" || snapshot === "server";

  const label =
    snapshot === "server"
      ? "Open Daily · Closes 11 PM IST"
      : snapshot === "open"
        ? "Open Now · Closes 11 PM IST"
        : snapshot === "closing-soon"
          ? "Open Now · Closes 11 PM Soon"
          : "Closed · Opens 6 AM IST · 24h Trial Booking";

  const compactLabel =
    snapshot === "server"
      ? "Till 11 PM"
      : snapshot === "open"
        ? "Open · Till 11 PM"
        : snapshot === "closing-soon"
          ? "Closes 11 PM"
          : "Opens 6 AM";

  return (
    <span
      className={`inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
        snapshot === "closing-soon"
          ? "border-[#E59A2B]/35 bg-[#FEF8EC] text-[#9A630A]"
          : isOpen
            ? "border-[#16794B]/25 bg-[#ECF7F1] text-[#16794B]"
            : "border-[#D9232D]/25 bg-[#FDF1F2] text-[#B41922]"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          snapshot === "closing-soon"
            ? "bg-[#E59A2B] animate-pulse"
            : isOpen
              ? "bg-[#16794B] animate-pulse"
              : "bg-[#D9232D]"
        }`}
      />
      <span>{compact ? compactLabel : label}</span>
    </span>
  );
}
