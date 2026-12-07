import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "@/components/ui/icons";
import { FOOTER_LINKS, FOOTER_PRODUCTS, SITE } from "@/constants/site";
import { Logo } from "@/components/layout/Logo";
import { SocialIcons } from "@/components/ui/SocialIcons";

const heading = "mb-2.5 text-[14px] font-semibold text-ink sm:mb-4 sm:text-[15px]";
const linkCls = "text-[13px] font-medium text-ink transition-colors hover:text-brand-600";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-white text-ink">
      {/* Replace public/images/footer-bg.jpg to change this picture. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <Image
          src="/images/footer-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[78%_100%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/90 via-white/75 to-white/55 sm:from-white/85 sm:via-white/70 sm:to-white/45"
      />

      <div className="container-page relative z-10 grid gap-7 py-9 sm:gap-10 sm:py-14 lg:py-20 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.45fr]">
        <div>
          <Logo size="large" />
          <p data-icon-trigger className="mt-4 flex gap-2 text-[13px] font-medium leading-relaxed text-ink sm:mt-5">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <span>{SITE.addressOneLine}</span>
          </p>
          <p className="mt-3 hidden text-[12.5px] leading-relaxed text-ink sm:block">
            Export activities supported by our associate export partner, RTV Exports Pvt Ltd.
          </p>
          <SocialIcons className="mt-4 sm:mt-5" />
        </div>

        {/* Side-by-side on mobile to avoid a long, cramped vertical stack */}
        <div className="grid grid-cols-2 gap-6 md:contents">
          <nav aria-label="Quick links">
            <h2 className={heading}>Quick Links</h2>
            <ul className="space-y-2 sm:space-y-2.5">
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
            <ul className="space-y-2 sm:space-y-2.5">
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
          <ul className="space-y-2.5 text-[13px] font-medium text-ink sm:space-y-3">
            <li className="flex items-center gap-2.5">
              <Phone aria-hidden className="size-4 shrink-0 text-brand-600" />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail aria-hidden className="size-4 shrink-0 text-brand-600" />
              <a href={`mailto:${SITE.email}`} className="break-all">
                {SITE.email}
              </a>
            </li>
          </ul>
          <Link
            href="/contact#enquiry"
            className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-brand-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-800 sm:mt-6 sm:w-auto"
          >
            Request a Call Back <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>

      <div className="relative z-10 border-t border-ink/10 bg-white/75 backdrop-blur-[2px]">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-4 text-center text-[11.5px] text-ink sm:flex-row sm:text-left sm:text-[12px]">
          <p>© {SITE.copyrightYear} Velmurugan Fertilizer Company Firm – Unit II. All Rights Reserved.</p>
          <ul className="flex flex-wrap items-center justify-center gap-3">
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
