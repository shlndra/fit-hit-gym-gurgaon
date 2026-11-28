import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Dumbbell,
  ExternalLink,
  Flame,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import {
  FLOOR_SHIFTS,
  GYM_INFO,
  MEMBER_HIGHLIGHTS,
  RATING_BREAKDOWN,
  TRAINING_ZONES,
} from "@/data/gym";
import { GymStatusBadge } from "@/components/GymStatusBadge";
import { HomeFeaturedPrograms } from "@/components/HomeFeaturedPrograms";
import { HomeMembershipPreview } from "@/components/HomeMembershipPreview";

export default function HomePage() {
  const mapEmbedUrl = `https://maps.google.com/maps?q=${GYM_INFO.coordinates.lat},${GYM_INFO.coordinates.lng}&z=17&output=embed`;

  return (
    <div className="overflow-x-clip">
      {/* Hero Section */}
      <section className="relative border-b border-[#E2DFD7] bg-gym-grid">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <GymStatusBadge />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DFD7] bg-white px-3 py-1 text-xs font-bold text-[#111318]">
                  <Star className="h-3.5 w-3.5 fill-[#E59A2B] text-[#E59A2B]" />
                  {GYM_INFO.rating}★ ({GYM_INFO.reviewCount} Google Reviews)
                </span>
              </div>

              <div className="space-y-3">
                <p className="font-hindi text-sm font-bold tracking-wide text-[#D9232D]">
                  {GYM_INFO.hindiName} · बैंक धानी रोड, सेक्टर 52, गुरुग्राम
                </p>
                <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.98] tracking-tight text-[#111318] sm:text-6xl lg:text-[4.15rem]">
                  Heavy Iron,{" "}
                  <span className="text-[#D9232D]">Honest Coaching</span> &amp;
                  Late-Night Lifting Till 11 PM.
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-[#484D57] sm:text-lg">
                  {GYM_INFO.heroSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9232D] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#B41922]"
                >
                  Book Free Floor Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/memberships"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111318] bg-white px-6 py-3.5 text-sm font-bold text-[#111318] transition hover:bg-[#111318] hover:text-white"
                >
                  Plans From ₹1,000/mo
                </Link>
                <a
                  href={`tel:+91${GYM_INFO.phone.raw}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2DFD7] bg-[#EFECE6] px-5 py-3.5 text-sm font-bold text-[#111318] hover:border-[#D9232D]"
                >
                  <Phone className="h-4 w-4 text-[#D9232D]" />
                  {GYM_INFO.phone.display}
                </a>
              </div>

              {/* 3 Hero Metric Cards */}
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E2DFD7] bg-white p-3.5">
                  <p className="font-display text-2xl font-extrabold uppercase text-[#16794B]">
                    Closes 11 PM
                  </p>
                  <p className="text-xs text-[#484D57]">
                    Morning &amp; Late-Evening Access
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E2DFD7] bg-white p-3.5">
                  <p className="font-display text-2xl font-extrabold uppercase tabular-nums text-[#111318]">
                    4.9★ (56)
                  </p>
                  <p className="text-xs text-[#484D57]">
                    Google Maps Top Rated
                  </p>
                </div>
                <div className="col-span-2 rounded-2xl border border-[#E2DFD7] bg-white p-3.5 sm:col-span-1">
                  <p className="font-display text-2xl font-extrabold uppercase text-[#D9232D]">
                    Unisex Floor
                  </p>
                  <p className="text-xs text-[#484D57]">
                    Strength · Cardio · PT
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Photography Collage */}
            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-12">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#E2DFD7] bg-[#111318] shadow-lg sm:col-span-12">
                  <Image
                    src="/images/hero-gym-floor.jpg"
                    alt="Crimson red squat racks, barbell plates, and kettlebells inside a strength gym floor"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#111318]/90 px-4 py-3 text-white backdrop-blur-sm">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#E59A2B]">
                        Bank Dhani Road · Sector 52, Gurugram
                      </p>
                      <p className="text-sm font-semibold">
                        Red Steel Racks, Full Dumbbell Stacks &amp; Guided Floor Form
                      </p>
                    </div>
                    <span className="rounded-full bg-[#D9232D] px-3 py-1 text-xs font-bold">
                      Open Till 11 PM
                    </span>
                  </div>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#111318] shadow-xs sm:col-span-7">
                  <Image
                    src="/images/dumbbells-rack.jpg"
                    alt="Paired hex dumbbells racked from light to heavy on the strength floor"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#111318]/85 px-3 py-1 text-[11px] font-semibold text-white">
                    2.5 kg – 40 kg Dumbbell Wall
                  </span>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-[#111318] p-4 text-white sm:col-span-5">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#E59A2B]">
                      <MapPin className="h-3.5 w-3.5 text-[#D9232D]" />
                      Saraswati Kunj II
                    </span>
                    <p className="font-display text-xl font-bold uppercase leading-snug">
                      Near Indian Overseas Bank
                    </p>
                    <p className="text-xs text-white/70">
                      Bank Dhani Rd, Wazirabad, Sector 52 · Plus Code{" "}
                      {GYM_INFO.address.plusCode}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#D9232D] hover:text-white"
                  >
                    Map &amp; Trial Pass →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Training Zones Overview */}
      <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
              5 Dedicated Training Zones
            </p>
            <h2 className="font-display text-4xl font-extrabold uppercase text-[#111318] sm:text-5xl">
              Built For Heavy Lifters, First-Timers &amp; Late-Shift Runners
            </h2>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 rounded-full border border-[#111318] px-5 py-2.5 text-xs font-bold text-[#111318] hover:bg-[#111318] hover:text-white"
          >
            Inspect Full Equipment List
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TRAINING_ZONES.map((zone, idx) => (
            <div
              key={zone.id}
              className={`flex flex-col overflow-hidden rounded-3xl border border-[#E2DFD7] bg-white shadow-xs ${
                idx === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="relative aspect-[16/10] bg-[#111318]">
                <Image
                  src={zone.image}
                  alt={zone.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#111318]/85 px-3 py-1 text-[11px] font-bold text-white">
                  {zone.subtitle}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl font-bold uppercase text-[#111318]">
                    {zone.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#484D57]">
                    {zone.description}
                  </p>
                </div>
                <ul className="space-y-1.5 border-t border-[#E2DFD7] pt-3 text-xs text-[#111318]">
                  {zone.equipmentHighlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D9232D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Programs & Passes */}
      <section className="border-y border-[#E2DFD7] bg-[#EFECE6]/70 py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
                Training Tracks &amp; Passes
              </p>
              <h2 className="font-display text-4xl font-extrabold uppercase text-[#111318] sm:text-5xl">
                Pick Your Goal Track Or Lock A Day Pass
              </h2>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#D9232D]"
            >
              Browse All 14 Programs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <HomeFeaturedPrograms />
        </div>
      </section>

      {/* Dark Iron Membership Preview Band */}
      <section
        id="memberships-preview"
        className="bg-[#111318] bg-iron-mesh py-16 text-white"
      >
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9232D]/20 px-3 py-1 text-xs font-bold text-[#E59A2B]">
                <Flame className="h-3.5 w-3.5 text-[#D9232D]" />
                Zero Admission Fee On Online Rate Locks
              </span>
              <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">
                Transparent Neighborhood Memberships
              </h2>
              <p className="text-sm text-white/75">
                Start with a complimentary floor tour or lock a Monthly,
                Quarterly, Half-Yearly, or Annual pass via UPI or Cash at the
                Bank Dhani Road reception desk.
              </p>
            </div>
            <Link
              href="/memberships"
              className="inline-flex items-center gap-2 rounded-full bg-[#D9232D] px-6 py-3 text-xs font-bold text-white hover:bg-[#B41922]"
            >
              Open Custom Plan Configurator
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <HomeMembershipPreview />
        </div>
      </section>

      {/* Floor Shifts + BMI Tool Callout */}
      <section className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF7F1] px-3 py-1 text-xs font-bold text-[#16794B]">
              <Clock className="h-3.5 w-3.5" />
              Open Till 11:00 PM
            </span>
            <h2 className="font-display text-4xl font-extrabold uppercase text-[#111318]">
              Pick Your Quietest Or Highest-Energy Shift
            </h2>
            <p className="text-sm leading-relaxed text-[#484D57]">
              Whether you train before a 9 AM Gurugram commute, want quiet midday
              squat racks, or decompress between 9 PM and 11 PM, our Bank Dhani
              Road floor stays stocked and coach-supported.
            </p>
            <div className="rounded-3xl border border-[#E2DFD7] bg-white p-5 space-y-3">
              <p className="font-display text-xl font-bold uppercase text-[#111318]">
                Want Weekly Splits &amp; Protein Macros?
              </p>
              <p className="text-xs text-[#484D57]">
                Use our interactive BMI, daily calorie target (TDEE), and 6-day
                Push/Pull/Legs split explorer tailored to Indian gym diets.
              </p>
              <Link
                href="/schedule"
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#D9232D]"
              >
                Open Schedule &amp; Calorie Calculator
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {FLOOR_SHIFTS.map((shift) => (
              <div
                key={shift.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E2DFD7] bg-white p-5 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
                      {shift.window}
                    </span>
                    <span className="rounded-full bg-[#F7F5F2] px-2.5 py-1 text-[11px] font-bold text-[#111318]">
                      {shift.crowdLevel}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#111318]">
                    {shift.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#484D57]">
                    <strong>Best for:</strong> {shift.bestFor}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#E2DFD7] pt-3 text-xs font-semibold text-[#16794B]">
                  {shift.coachNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Rating 4.9★ & Member Highlights + Location Preview */}
      <section className="border-t border-[#E2DFD7] bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Rating Breakdown Card */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#111318] p-7 text-white lg:col-span-4">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D9232D] font-display text-3xl font-extrabold">
                    {GYM_INFO.rating}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-[#E59A2B]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#E59A2B] text-[#E59A2B]"
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-sm font-bold">
                      {GYM_INFO.reviewCount} Verified Google Reviews
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  {RATING_BREAKDOWN.map((row) => (
                    <div
                      key={row.stars}
                      className="flex items-center gap-3 text-xs"
                    >
                      <span className="w-8 font-bold text-white/80">
                        {row.label}
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#E59A2B]"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="w-9 text-right tabular-nums text-white/65">
                        {row.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                <p className="text-xs text-white/70">
                  See live Google Maps photos, user reviews, and directions for
                  Fit hit Gym in Saraswati Kunj II.
                </p>
                <a
                  href={GYM_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#111318] hover:bg-[#D9232D] hover:text-white"
                >
                  View Listing on Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* 4 Review Theme Highlights */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {MEMBER_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#E2DFD7] bg-[#F7F5F2] p-5"
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D9232D]">
                      {item.category}
                    </span>
                    <h3 className="font-display text-2xl font-bold uppercase text-[#111318]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#484D57]">
                      {item.summary}
                    </p>
                  </div>
                  <p className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#16794B]">
                    <ShieldCheck className="h-4 w-4" />
                    {item.ratingLabel}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Embedded Google Map + Visit CTA */}
          <div className="grid overflow-hidden rounded-3xl border border-[#E2DFD7] bg-[#F7F5F2] lg:grid-cols-12">
            <div className="flex flex-col justify-between space-y-5 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#D9232D]">
                  <Users className="h-3.5 w-3.5" />
                  Walk-In Friendly · Sector 52
                </span>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#111318]">
                  Drop By Bank Dhani Road Tonight Till 11 PM
                </h2>
                <p className="text-sm text-[#484D57]">
                  {GYM_INFO.address.full}
                </p>
                <ul className="space-y-1.5 text-xs text-[#111318]">
                  {GYM_INFO.address.landmarks.map((lm) => (
                    <li key={lm} className="flex items-start gap-2">
                      <Dumbbell className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9232D]" />
                      <span>{lm}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9232D] px-5 py-3 text-xs font-bold text-white hover:bg-[#B41922]"
                >
                  Book Free Trial Slot
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`tel:+91${GYM_INFO.phone.raw}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#111318] bg-white px-5 py-3 text-xs font-bold text-[#111318]"
                >
                  Call {GYM_INFO.phone.display}
                </a>
              </div>
            </div>

            <div className="min-h-[320px] bg-[#E2DFD7] lg:col-span-7">
              <iframe
                title="Fit hit Gym Bank Dhani Road Sector 52 Gurugram Map"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
