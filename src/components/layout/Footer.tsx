import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "@/components/ui/icons";
import { FOOTER_LINKS, FOOTER_PRODUCTS, SITE } from "@/constants/site";
import { Logo } from "@/components/layout/Logo";
import { SocialIcons } from "@/components/ui/SocialIcons";

const heading = "mb-4 text-[15px] font-semibold text-ink";
const linkCls = "text-[13px] font-medium text-ink transition-colors hover:text-brand-600";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white text-ink">
      <div className="container-page relative z-10 grid gap-10 pt-14 pb-2 lg:pt-20 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.45fr]">
        <div>
          <Logo size="large" />
          <p data-icon-trigger className="mt-5 flex gap-2 text-[13px] font-medium leading-relaxed text-ink">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <span>
              {SITE.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </span>
          </p>
          <p className="mt-4 text-[12.5px] leading-relaxed text-ink">
            Export activities supported by our associate export partner, RTV Exports Pvt Ltd.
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
          <ul className="space-y-3 text-[13px] font-medium text-ink">
            <li className="flex items-center gap-2.5">
              <Phone aria-hidden className="size-4 text-brand-600" />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail aria-hidden className="size-4 text-brand-600" />
              <a href={`mailto:${SITE.email}`} className="break-all">
                {SITE.email}
              </a>
            </li>
          </ul>
          <Link
            href="/contact#enquiry"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-[4px] bg-brand-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Request a Call Back <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>

      {/* Replace public/images/footer-bg.jpg to change this picture. */}
      <div aria-hidden="true" className="relative mt-10 h-48 sm:h-64 lg:h-80">
        <Image src="/images/footer-bg.jpg" alt="" fill sizes="100vw" className="object-cover object-[78%_100%]" />
      </div>

      <div>
        <div className="container-page flex flex-col items-center justify-between gap-2 py-4 text-[12px] text-ink sm:flex-row">
          <p>© {SITE.copyrightYear} Velmurugan Fertilizer Company Firm – Unit II. All Rights Reserved.</p>
          <ul className="flex items-center gap-3">
            <li>
              <Link href="/privacy-policy" className="hover:text-brand-600">
                Privacy Policy
              </Link>
            </li>
            <li aria-hidden className="h-3 w-px bg-line" />
            <li>
              <Link href="/terms" className="hover:text-brand-600">
                Terms &amp; Conditions
              </Link>
            </li>
            <li aria-hidden className="h-3 w-px bg-line" />
            <li>
              <Link href="/sitemap-page" className="hover:text-brand-600">
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
