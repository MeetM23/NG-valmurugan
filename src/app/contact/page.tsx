import type { Metadata } from "next";
import { ArrowRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { ContactHero } from "@/components/sections/ContactHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Eyebrow, SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { ShapeOrganicPebble, ShapeQuarterCurve } from "@/components/ui/ShapesGallery";
import { INQUIRY_TYPES, SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Velmurugan Fertilizer Company Firm for product enquiries, distribution opportunities, export enquiries, customized product development, private label and contract manufacturing.",
};

const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`;
const mapsDirections = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`;

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      {/* Contact Information */}
      <Reveal>
      <section className="relative isolate overflow-hidden container-page mt-14 grid items-start gap-8 lg:grid-cols-[0.85fr_2fr]">
        <ShapeOrganicPebble className="absolute -left-8 -top-8 -z-10 text-brand-600/[0.15]" size={240} />
        <div>
          <Eyebrow>Contact Us</Eyebrow>
          <SectionTitle className="mt-1">{SITE.name}</SectionTitle>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">
            Whether you are looking for fertilizer products, biostimulant solutions, customized formulations, private
            label manufacturing or contract manufacturing opportunities, we welcome the opportunity to connect with you.
          </p>
        </div>

        <ul className="stagger-grid grid gap-4 sm:grid-cols-2">
          <li className="card-soft flex h-full flex-col bg-[#f8faf8] p-6">
            <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
              <MapPin aria-hidden className="size-5" strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 text-[16px] font-semibold text-ink">Location</h3>
            <p className="mt-2 text-[13.5px] text-muted">{SITE.addressOneLine}</p>
          </li>

          <li className="card-soft flex h-full flex-col bg-[#f8faf8] p-6">
            <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
              <Phone aria-hidden className="size-5" strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 text-[16px] font-semibold text-ink">Phone</h3>
            <p className="mt-2 text-[13.5px] text-muted">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-brand-700">
                {SITE.phone}
              </a>
            </p>
          </li>

          <li className="card-soft flex h-full flex-col bg-[#f8faf8] p-6">
            <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
              <Mail aria-hidden className="size-5" strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 text-[16px] font-semibold text-ink">Email</h3>
            <p className="mt-2 break-all text-[13.5px] text-muted">
              <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-brand-700">
                {SITE.email}
              </a>
            </p>
          </li>

          <li className="card-soft flex h-full flex-col bg-[#f8faf8] p-6">
            <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
              <Globe aria-hidden className="size-5" strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 text-[16px] font-semibold text-ink">Website</h3>
            <p className="mt-2 break-all text-[13.5px] text-muted">
              <a
                href={SITE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-brand-700"
              >
                {SITE.website}
              </a>
            </p>
          </li>
        </ul>
      </section>
      </Reveal>

      {/* Location & Google Map */}
      <Reveal>
      <section className="container-page mt-10 grid gap-6 lg:grid-cols-[1fr_1.45fr]">
        <div className="relative isolate overflow-hidden flex flex-col justify-between rounded-md bg-brand-900 p-7 text-white sm:p-8">
          <ShapeQuarterCurve className="absolute -right-10 -top-10 -z-10 text-white/[0.08]" size={220} />
          <div>
            <div className="flex items-start gap-3.5">
              <MapPin aria-hidden className="mt-0.5 size-6 shrink-0 text-brand-400" strokeWidth={1.6} />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-400">Location</p>
                <h2 className="mt-1 text-[18px] font-semibold leading-snug">{SITE.unitName}</h2>
              </div>
            </div>
            <address className="mt-4 pl-9 text-[14.5px] not-italic leading-[1.65] text-white/90">
              {SITE.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
          <div className="mt-6 pl-9">
            <a
              href={mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-white/40 bg-brand-800 px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-brand-700"
            >
              Get Directions <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>

        <div className="min-h-[280px] overflow-hidden rounded-md border border-line bg-brand-50/30 lg:min-h-[320px]">
          <iframe
            title="Map showing the location of Velmurugan Fertilizer Company Firm in Villupuram"
            src={mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[280px] w-full border-0 lg:min-h-[320px]"
          />
        </div>
      </section>
      </Reveal>

      {/* Business Enquiries */}
      <Reveal>
      <section className="container-page mb-16 mt-12">
        <h2 className="text-[24px] font-semibold leading-tight text-brand-800 sm:text-[28px]">Business Enquiries</h2>
        <ul className="stagger-grid mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {INQUIRY_TYPES.map((t) => (
            <li key={t} className="card-soft flex items-center gap-3 p-4 text-[14.5px] font-medium text-ink">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand-600" />
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-700">
          We look forward to building long-term business relationships.
        </p>
      </section>
      </Reveal>

      <CtaBand
        title="Let’s Connect"
        text="We welcome enquiries from distributors, dealers, agricultural companies, importers and business partners."
        primary={{ label: "Start a Conversation", href: "#enquiry" }}
        image="/images/contact-export.jpg"
      />
    </>
  );
}
