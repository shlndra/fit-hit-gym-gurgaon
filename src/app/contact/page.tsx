import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, Phone, ShieldCheck } from "lucide-react";
import { GYM_INFO } from "@/data/gym";
import { TrialInquiryForm } from "@/components/TrialInquiryForm";

export const metadata: Metadata = {
  title: "Visit Fit hit Gym, Google Map & Book Free Trial",
  description:
    "Find Fit hit Gym on Bank Dhani Road, near Indian Overseas Bank, Saraswati Kunj II, Wazirabad, Sector 52, Gurugram. Call 090157 99676 or reserve a free trial till 11 PM.",
};

export default function ContactPage() {
  const mapEmbedUrl = `https://maps.google.com/maps?q=${GYM_INFO.coordinates.lat},${GYM_INFO.coordinates.lng}&z=17&output=embed`;

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
      <div className="max-w-3xl space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1F2] px-3.5 py-1 text-xs font-bold text-[#D9232D]">
          <MapPin className="h-3.5 w-3.5" />
          Plus Code: {GYM_INFO.address.plusCode}
        </span>
        <h1 className="font-display text-4xl font-extrabold uppercase text-[#111318] sm:text-5xl">
          Locate Fit hit Gym &amp; Book A Free Trial
        </h1>
        <p className="text-base text-[#484D57]">
          Drop by our Bank Dhani Road floor near Indian Overseas Bank (open
          till 11:00 PM) or reserve a complimentary walkthrough slot using the
          form below.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Details + Map */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-5 rounded-3xl border border-[#E2DFD7] bg-white p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
                Exact Address
              </p>
              <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#111318]">
                {GYM_INFO.address.full}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#484D57]">
                {GYM_INFO.address.landmarks.map((lm) => (
                  <li key={lm}>• {lm}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E2DFD7] pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D9232D]">
                Reception Phone &amp; WhatsApp
              </p>
              <div className="mt-2 flex items-center justify-between rounded-2xl bg-[#F7F5F2] px-4 py-3">
                <div>
                  <p className="text-xs text-[#6C7280]">Gym Desk Line</p>
                  <a
                    href={`tel:+91${GYM_INFO.phone.raw}`}
                    className="inline-flex items-center gap-1.5 text-base font-extrabold text-[#111318] hover:text-[#D9232D]"
                  >
                    <Phone className="h-4 w-4 text-[#D9232D]" />
                    {GYM_INFO.phone.display}
                  </a>
                </div>
                <a
                  href={`https://wa.me/${GYM_INFO.phone.whatsappNumber}?text=${encodeURIComponent(
                    "Hi Fit hit Gym! I want to check floor timings and book a free trial session."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#16794B] px-4 py-2 text-xs font-bold text-white hover:bg-[#12623D]"
                >
                  WhatsApp Now
                </a>
              </div>
            </div>

            <div className="space-y-2 border-t border-[#E2DFD7] pt-4 text-xs text-[#484D57]">
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#16794B]" />
                <div>
                  <p className="font-bold text-[#111318]">
                    {GYM_INFO.hours.monSat}
                  </p>
                  <p>{GYM_INFO.hours.sundayNote}</p>
                </div>
              </div>
              <p className="inline-flex items-center gap-1.5 font-semibold text-[#16794B]">
                <ShieldCheck className="h-3.5 w-3.5" />
                UPI / Google Pay &amp; Cash Accepted · Free Day-1 Form Tour
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#E2DFD7] bg-white shadow-xs">
            <iframe
              title="Fit hit Gym Sector 52 Gurugram Google Map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0"
            />
            <div className="flex items-center justify-between bg-[#111318] px-4 py-3 text-xs text-white">
              <span className="font-semibold">
                {GYM_INFO.coordinates.lat}, {GYM_INFO.coordinates.lng}
              </span>
              <a
                href={GYM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#E59A2B] hover:underline"
              >
                Open Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Trial Form */}
        <div className="lg:col-span-7">
          <TrialInquiryForm />
        </div>
      </div>
    </div>
  );
}
