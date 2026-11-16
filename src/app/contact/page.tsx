import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Clock,
  Factory,
  Mail,
  MapPin,
  Phone,
  Ship,
} from "lucide-react";
import { ContactHero } from "@/components/sections/ContactHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Eyebrow, SectionTitle } from "@/components/ui/SectionTitle";
import { ShapeOrganicPebble, ShapeQuarterCurve } from "@/components/ui/ShapesGallery";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Velmurugan Fertiliser Company for product enquiries, business partnerships, export opportunities and general queries.",
};

const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`;
const mapsDirections = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`;

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      {/* Contact Information */}
      <section className="relative isolate overflow-hidden container-page mt-14 grid items-start gap-8 lg:grid-cols-[0.85fr_2fr]">
        <ShapeOrganicPebble className="absolute -left-8 -top-8 -z-10 text-brand-600/[0.15]" size={240} />
        <div>
          <Eyebrow>Get in Touch</Eyebrow>
          <SectionTitle className="mt-1">Direct Contact</SectionTitle>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">
            Whether you are a farmer, distributor, importer, or business partner, our team is ready to assist you.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-3">
          <li className="card-soft flex h-full flex-col bg-[#f8faf8] p-6">
            <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
              <Phone aria-hidden className="size-5" strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 text-[16px] font-semibold text-ink">Call Us</h3>
            <div className="mt-2 space-y-1 text-[13.5px] text-muted">
              {SITE.phones.map((p) => (
                <p key={p}>
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="transition-colors hover:text-brand-700">
                    {p}
                  </a>
                </p>
              ))}
            </div>
          </li>

          <li className="card-soft flex h-full flex-col bg-[#f8faf8] p-6">
            <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
              <Mail aria-hidden className="size-5" strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 text-[16px] font-semibold text-ink">Email Us</h3>
            <div className="mt-2 space-y-1 text-[13.5px] text-muted">
              <p className="break-all">
                <a href={`mailto:${SITE.exportEmail}`} className="transition-colors hover:text-brand-700">
                  {SITE.exportEmail}
                </a>
              </p>
              <p className="break-all">
                <a href={`mailto:${SITE.infoEmail}`} className="transition-colors hover:text-brand-700">
                  {SITE.infoEmail}
                </a>
              </p>
            </div>
          </li>

          <li className="card-soft flex h-full flex-col bg-[#f8faf8] p-6">
            <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
              <Clock aria-hidden className="size-5" strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 text-[16px] font-semibold text-ink">Business Hours</h3>
            <div className="mt-2 space-y-1 text-[13.5px] text-muted">
              <p>Monday – Saturday</p>
              <p>9:00 AM – 6:00 PM (IST)</p>
              <p>Sunday – Closed</p>
            </div>
          </li>
        </ul>
      </section>

      {/* Registered Office & Google Map */}
      <section className="container-page mt-10 grid gap-6 lg:grid-cols-[1fr_1.45fr]">
        <div className="relative isolate overflow-hidden flex flex-col justify-between rounded-md bg-brand-900 p-7 text-white sm:p-8">
          <ShapeQuarterCurve className="absolute -right-10 -top-10 -z-10 text-white/[0.08]" size={220} />
          <div>
            <div className="flex items-start gap-3.5">
              <MapPin aria-hidden className="mt-0.5 size-6 shrink-0 text-brand-400" strokeWidth={1.6} />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-400">Headquarters</p>
                <h2 className="mt-1 text-[18px] font-semibold leading-snug">
                  Registered Office &amp; Manufacturing Unit I
                </h2>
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
            title="Map showing the Velmurugan Fertiliser Company location near Arasur, Villupuram"
            src={mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[280px] w-full border-0 lg:min-h-[320px]"
          />
        </div>
      </section>

      {/* Additional Business Locations */}
      <section className="container-page mb-16 mt-8 grid gap-4 md:grid-cols-3">
        <article className="card-soft flex h-full gap-4 p-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-600">
            <Factory aria-hidden className="size-5" strokeWidth={1.6} />
          </span>
          <div>
            <h3 className="text-[15.5px] font-semibold text-ink">Manufacturing Unit II</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              Asur Village, Thiruvennainallur Taluk, Villupuram District – 607 107, Tamil Nadu, India.
            </p>
          </div>
        </article>

        <article className="card-soft flex h-full gap-4 p-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-600">
            <Building2 aria-hidden className="size-5" strokeWidth={1.6} />
          </span>
          <div>
            <h3 className="text-[15.5px] font-semibold text-ink">Corporate Office (Chennai)</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              New No. 45, Old No. 21, 2nd Floor, 3rd Main Road, R.A. Puram, Chennai – 600 028, Tamil Nadu, India.
            </p>
          </div>
        </article>

        <article className="card-soft flex h-full gap-4 p-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-600">
            <Ship aria-hidden className="size-5" strokeWidth={1.6} />
          </span>
          <div>
            <h3 className="text-[15.5px] font-semibold text-ink">Export Division</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              For international enquiries, contact the export team at{" "}
              <a href={`mailto:${SITE.exportEmail}`} className="break-all font-medium text-brand-600 hover:underline">
                {SITE.exportEmail}
              </a>
              .
            </p>
          </div>
        </article>
      </section>

      <CtaBand
        title="Partner with Us for a Greener Tomorrow"
        text="Together, we can create a healthier, more productive and sustainable world."
        primary={{ label: "Start a Conversation", href: "#enquiry" }}
        image="/images/contact-export.jpg"
      />
    </>
  );
}
