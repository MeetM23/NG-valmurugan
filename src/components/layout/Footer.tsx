import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { FOOTER_LINKS, FOOTER_PRODUCTS, SITE } from "@/constants/site";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { ShapeBioClover, ShapeQuarterCurve } from "@/components/ui/ShapesGallery";

const heading = "mb-4 text-[15px] font-semibold text-white";
const linkCls = "text-[13px] text-white/80 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-brand-900 text-white">
      <ShapeQuarterCurve className="absolute right-0 top-0 -z-10 text-white/[0.04]" size={280} />
      <ShapeBioClover className="absolute left-8 top-10 -z-10 hidden text-white/[0.05] lg:block" size={180} />
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.45fr]">
        <div>
          <Image
            src="/images/logo-footer.png"
            alt="Velmurugan Fertiliser Company"
            width={420}
            height={120}
            className="h-[60px] w-auto"
          /> 
          <p className="mt-5 flex gap-2 text-[13px] leading-relaxed text-white/85">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-400" />
            <span>
              {SITE.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </span>
          </p>
          <SocialIcons className="mt-5" />
        </div>

        <nav aria-label="Quick links">
          <h2 className={heading}>Quick Links</h2>
          <ul className="space-y-2.5">
            {FOOTER_LINKS.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className={linkCls}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Our products">
          <h2 className={heading}>Our Products</h2>
          <ul className="space-y-2.5">
            {FOOTER_PRODUCTS.map((i) => (
              <li key={i.label}>
                <Link href={i.href} className={linkCls}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Contact Us</h2>
          <ul className="space-y-3 text-[13px] text-white/85">
            <li className="flex items-center gap-2.5">
              <Phone aria-hidden className="size-4 text-brand-400" />
              <a href={`tel:${SITE.phones[0].replace(/\s/g, "")}`}>{SITE.phones[0]}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle aria-hidden className="size-4 text-brand-400" />
              <a href={`tel:${SITE.phones[1].replace(/\s/g, "")}`}>{SITE.phones[1]}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail aria-hidden className="size-4 text-brand-400" />
              <a href={`mailto:${SITE.exportEmail}`} className="break-all">
                {SITE.exportEmail}
              </a>
            </li>
          </ul>
          <Link
            href="/contact#enquiry"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-[4px] bg-brand-600 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-500"
          >
            Request a Call Back <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 bg-brand-950">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-4 text-[12px] text-white/80 sm:flex-row">
          <p>© {SITE.copyrightYear} Velmurugan Fertiliser Company. All Rights Reserved.</p>
          <ul className="flex items-center gap-3">
            <li>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li aria-hidden className="h-3 w-px bg-white/30" />
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
            </li>
            <li aria-hidden className="h-3 w-px bg-white/30" />
            <li>
              <Link href="/sitemap-page" className="hover:text-white">
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
