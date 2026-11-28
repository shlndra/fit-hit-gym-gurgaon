import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShieldCheck, Star } from "lucide-react";
import {
  GYM_INFO,
  GYM_STANDARDS,
  MEMBER_HIGHLIGHTS,
  RATING_BREAKDOWN,
} from "@/data/gym";

export const metadata: Metadata = {
  title: "About Fit hit Gym, Floor Standards & 4.9★ Google Reviews",
  description:
    "Discover why Sector 52 and Wazirabad lifters rate Fit hit Gym 4.9★ across 56 Google reviews — approachable trainers, heavy iron, and 11 PM closing.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6">
      {/* Intro Grid */}
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1F2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D9232D]">
            <Star className="h-3.5 w-3.5 fill-[#E59A2B] text-[#E59A2B]" />
            4.9★ Rated Neighborhood Club · {GYM_INFO.reviewCount} Reviews
          </span>
          <h1 className="font-display text-4xl font-extrabold uppercase leading-tight text-[#111318] sm:text-5xl">
            No-Nonsense Strength &amp; Conditioning In Saraswati Kunj II.
          </h1>
          <p className="text-base leading-relaxed text-[#484D57]">
            Positioned steps from Indian Overseas Bank on Bank Dhani Road, Fit
            hit Gym was built for real neighborhood consistency: durable red
            steel power racks, full dumbbell sets, reliable cardio hardware, and
            trainers who focus on proper biomechanics instead of flashy sales
            scripts.
          </p>
          <p className="text-base leading-relaxed text-[#484D57]">
            With floor access running up to 11:00 PM, working professionals from
            Golf Course Road, CyberHub, and Sohna Road — alongside college
            students and local Wazirabad families — never have to skip leg day
            because of traffic.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#D9232D] px-6 py-3 text-sm font-bold text-white hover:bg-[#B41922]"
            >
              Book a Free Walk-In Trial
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={GYM_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#111318] bg-white px-6 py-3 text-sm font-bold text-[#111318]"
            >
              Open Google Maps Reviews
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#E2DFD7] bg-[#111318]">
            <Image
              src="/images/deadlift-strength-training.jpg"
              alt="Strength training barbell deadlift setup at Fit hit Gym"
              fill
              sizes="(max-width: 1024px) 100vw, 25vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#E2DFD7] bg-[#111318]">
            <Image
              src="/images/personal-trainer-floor.jpg"
              alt="Personal trainer floor supervision at Fit hit Gym"
              fill
              sizes="(max-width: 1024px) 100vw, 25vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#E2DFD7] bg-[#111318] sm:col-span-2">
            <Image
              src="/images/barbell-plates-zone.jpg"
              alt="Olympic bumper plates and red accent training wall"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4 Gym Standards */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
            First-Timer Etiquette &amp; Standards
          </p>
          <h2 className="font-display text-3xl font-extrabold uppercase text-[#111318]">
            4 Floor Habits That Keep Our Gym Clean &amp; Safe
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {GYM_STANDARDS.map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-[#E2DFD7] bg-white p-6 shadow-xs"
            >
              <span className="font-display text-4xl font-extrabold text-[#D9232D]">
                {item.step}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#111318]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#484D57]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Google Rating & Community Highlights */}
      <section className="grid gap-8 rounded-3xl border border-[#E2DFD7] bg-white p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
              Google Maps Verified Score
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-6xl font-extrabold text-[#111318]">
                {GYM_INFO.rating}
              </span>
              <div>
                <div className="flex gap-1 text-[#E59A2B]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#E59A2B] text-[#E59A2B]"
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs font-bold text-[#484D57]">
                  Based on {GYM_INFO.reviewCount} Google Reviews
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {RATING_BREAKDOWN.map((r) => (
              <div key={r.stars} className="flex items-center gap-3 text-xs">
                <span className="w-8 font-bold text-[#111318]">{r.label}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#EFECE6]">
                  <div
                    className="h-full rounded-full bg-[#E59A2B]"
                    style={{ width: `${r.pct}%` }}
                  />
                </div>
                <span className="w-9 text-right tabular-nums text-[#6C7280]">
                  {r.pct}%
                </span>
              </div>
            ))}
          </div>

          <a
            href={GYM_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#D9232D] hover:underline"
          >
            Read live reviews on Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {MEMBER_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-[#F7F5F2] p-5"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9232D]">
                  {item.category}
                </span>
                <h3 className="font-display text-xl font-bold uppercase text-[#111318]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#484D57]">
                  {item.summary}
                </p>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#16794B]">
                <ShieldCheck className="h-4 w-4" />
                {item.ratingLabel}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
