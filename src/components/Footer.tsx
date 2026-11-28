import Link from "next/link";
import { Clock, ExternalLink, MapPin, Phone, Star } from "lucide-react";
import { GYM_INFO } from "@/data/gym";
import { BrandEmblem } from "@/components/BrandEmblem";

export function Footer() {
  return (
    <footer className="border-t border-[#262933] bg-[#111318] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12">
        {/* Brand Column */}
        <div className="space-y-4 lg:col-span-4">
          <div className="flex items-center gap-3">
            <BrandEmblem className="h-11 w-11 shrink-0" />
            <div>
              <p className="font-display text-2xl font-extrabold uppercase tracking-tight">
                {GYM_INFO.name}
              </p>
              <p className="font-hindi text-xs font-bold text-[#D9232D]">
                {GYM_INFO.hindiName} · सेक्टर 52, गुरुग्राम
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/75">
            {GYM_INFO.heroSubtitle}
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold">
            <Star className="h-3.5 w-3.5 fill-[#E59A2B] text-[#E59A2B]" />
            <span>
              {GYM_INFO.rating}★ Google Rating ({GYM_INFO.reviewCount} Reviews)
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="space-y-3 lg:col-span-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
            Explore Gym
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link href="/" className="hover:text-white">
                Home Overview
              </Link>
            </li>
            <li>
              <Link href="/programs" className="hover:text-white">
                Programs &amp; Equipment
              </Link>
            </li>
            <li>
              <Link href="/memberships" className="hover:text-white">
                Memberships &amp; PT
              </Link>
            </li>
            <li>
              <Link href="/schedule" className="hover:text-white">
                Timings &amp; BMI Tools
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About &amp; Google Reviews
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Visit &amp; Free Trial
              </Link>
            </li>
          </ul>
        </div>

        {/* Hours & Contact */}
        <div className="space-y-3 lg:col-span-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
            Timings &amp; Desk
          </p>
          <div className="space-y-2.5 text-sm text-white/80">
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E59A2B]" />
              <div>
                <p className="font-semibold text-white">
                  {GYM_INFO.hours.monSat}
                </p>
                <p className="text-xs text-white/60">
                  {GYM_INFO.hours.sundayNote}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#D9232D]" />
              <a
                href={`tel:+91${GYM_INFO.phone.raw}`}
                className="font-bold text-white hover:text-[#D9232D]"
              >
                {GYM_INFO.phone.display}
              </a>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={`https://wa.me/${GYM_INFO.phone.whatsappNumber}?text=${encodeURIComponent(
                  "Hi Fit hit Gym! I'd like to know about trial sessions & memberships."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#16794B] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#12623D]"
              >
                WhatsApp Reception
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="space-y-3 lg:col-span-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
            Location &amp; Map
          </p>
          <div className="flex items-start gap-2.5 text-sm text-white/80">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9232D]" />
            <div className="space-y-1.5">
              <p className="leading-relaxed">{GYM_INFO.address.full}</p>
              <p className="text-xs font-semibold text-[#E59A2B]">
                Plus Code: {GYM_INFO.address.plusCode}
              </p>
            </div>
          </div>
          <a
            href={GYM_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white hover:border-[#D9232D] hover:bg-[#D9232D]"
          >
            Open in Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/55">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p>
            © 2026 {GYM_INFO.name} ({GYM_INFO.hindiName}) ·
            Saraswati Kunj II, Sector 52, Gurugram
          </p>
          <p>UPI / Google Pay &amp; Cash Accepted at Reception · Open Till 11 PM</p>
        </div>
      </div>
    </footer>
  );
}
