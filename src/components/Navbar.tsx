"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, Ticket, X } from "lucide-react";
import { GYM_INFO } from "@/data/gym";
import { BrandEmblem } from "@/components/BrandEmblem";
import { GymStatusBadge } from "@/components/GymStatusBadge";
import { usePassBag } from "@/components/PassContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/memberships", label: "Memberships" },
  { href: "/schedule", label: "Schedule & BMI" },
  { href: "/about", label: "About & Reviews" },
  { href: "/contact", label: "Visit & Trial" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalCount, openDrawer } = usePassBag();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DFD7] bg-[#FFFFFF]/95 backdrop-blur-md">
      {/* Top Neighborhood Strip */}
      <div className="bg-[#111318] px-4 py-1.5 text-xs text-white/85">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p className="truncate">
            Bank Dhani Rd, Near Indian Overseas Bank · Saraswati Kunj II,
            Sector 52, Gurugram ·{" "}
            <span className="font-bold text-[#E59A2B]">
              4.9★ ({GYM_INFO.reviewCount} Reviews)
            </span>
          </p>
          <div className="flex items-center gap-3 font-medium">
            <a
              href={`tel:+91${GYM_INFO.phone.raw}`}
              className="inline-flex items-center gap-1 text-white hover:text-[#D9232D]"
            >
              <Phone className="h-3 w-3 text-[#D9232D]" />
              {GYM_INFO.phone.display}
            </a>
            <span className="hidden text-white/35 sm:inline">|</span>
            <span className="hidden sm:inline text-emerald-400">
              Open Daily · Closes 11 PM
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
        <Link
          href="/"
          className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
          onClick={() => setMobileOpen(false)}
        >
          <BrandEmblem className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display whitespace-nowrap text-xl font-extrabold uppercase tracking-tight text-[#111318] sm:text-2xl">
                {GYM_INFO.name}
              </span>
              <span className="font-hindi hidden whitespace-nowrap text-xs font-bold text-[#D9232D] sm:inline">
                {GYM_INFO.hindiName}
              </span>
            </div>
            <p className="truncate text-[10px] font-medium text-[#6C7280] sm:text-[11px]">
              Sector 52 · Gurugram
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#111318] text-white"
                    : "text-[#484D57] hover:bg-[#EFECE6] hover:text-[#111318]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden xl:block">
            <GymStatusBadge compact />
          </div>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open Pass and Trial Bag"
            className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-[#D9232D] px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#B41922] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <Ticket className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span>Pass Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold tabular-nums text-[#D9232D]">
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2DFD7] bg-white text-[#111318] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2DFD7] bg-white px-4 py-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between">
            <GymStatusBadge compact />
            <a
              href={`tel:+91${GYM_INFO.phone.raw}`}
              className="text-xs font-bold text-[#D9232D]"
            >
              Call {GYM_INFO.phone.display}
            </a>
          </div>
          <nav className="grid gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-[#111318] text-white"
                      : "bg-[#F7F5F2] text-[#111318] hover:bg-[#EFECE6]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
