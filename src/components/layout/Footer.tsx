import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "@/components/ui/icons";
import { FOOTER_LINKS, FOOTER_PRODUCTS, SITE } from "@/constants/site";
import { Logo } from "@/components/layout/Logo";
import { SocialIcons } from "@/components/ui/SocialIcons";

const heading = "mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted";
const linkCls = "inline-flex min-h-[32px] items-center text-[14px] text-ink transition-colors hover:text-brand-600";

export function Footer() {
  return (
    <footer className="border-t border-line bg-brand-50 text-ink">
      <div className="container-page grid gap-10 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.35fr] lg:gap-12 lg:py-20">
        <div>
          <Logo size="large" />
          <p data-icon-trigger className="mt-5 flex gap-2 text-[14px] leading-relaxed text-ink">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <span>{SITE.addressOneLine}</span>
          </p>
          <p className="mt-3 max-w-[300px] text-[13px] leading-relaxed text-muted">
            Export activities supported by our associate export partner, RTV Exports Pvt Ltd.
          </p>
          <SocialIcons className="mt-5" />
        </div>

        {/* Side-by-side on mobile to avoid a long, cramped vertical stack */}
        <div className="grid grid-cols-2 gap-8 md:contents">
          <nav aria-label="Quick links">
            <h2 className={heading}>Quick Links</h2>
            <ul className="space-y-0.5">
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
            <ul className="space-y-0.5">
              {FOOTER_PRODUCTS.map((i) => (
                <li key={i.label}>
                  <Link href={i.href} className={linkCls}>
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div>
          <h2 className={heading}>Contact Us</h2>
          <ul className="space-y-3.5 text-[14px] text-ink">
            <li className="flex items-center gap-3">
              <Phone aria-hidden className="size-4 shrink-0 text-brand-600" />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-brand-600">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail aria-hidden className="size-4 shrink-0 text-brand-600" />
              <a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-brand-600">
                {SITE.email}
              </a>
            </li>
          </ul>
          <Link
            href="/contact#enquiry"
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 text-[14.5px] font-medium text-white transition-colors hover:bg-brand-800 sm:w-auto"
          >
            Request a Call Back <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-center text-[12.5px] text-muted sm:flex-row sm:text-left">
          <p>© {SITE.copyrightYear} Velmurugan Fertilizer Company Firm – Unit II. All Rights Reserved.</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-brand-600">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-brand-600">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link href="/sitemap-page" className="transition-colors hover:text-brand-600">
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
