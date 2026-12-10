import { Globe, Leaf, Mail, Phone } from "@/components/ui/icons";
import { SITE } from "@/constants/site";

/** Slim utility strip. Hidden on small screens, where the same details sit in the footer and menu. */
export function TopBar() {
  return (
    <div className="hidden border-b border-line bg-brand-50 text-[12px] text-muted sm:block">
      <div className="container-page flex h-9 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <span data-icon-trigger className="flex items-center gap-2">
            <Leaf aria-hidden className="size-3.5 text-brand-600" />
            50+ Years of Industry Experience
          </span>
          <span data-icon-trigger className="hidden items-center gap-2 md:flex">
            <Globe aria-hidden className="size-3.5 text-brand-600" />
            Export partner: RTV Exports Pvt Ltd
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 transition-colors hover:text-brand-700"
          >
            <Phone aria-hidden className="size-3.5 text-brand-600" />
            {SITE.phone}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="hidden items-center gap-2 transition-colors hover:text-brand-700 lg:flex"
          >
            <Mail aria-hidden className="size-3.5 text-brand-600" />
            {SITE.email}
          </a>
        </div>
      </div>
    </div>
  );
}
