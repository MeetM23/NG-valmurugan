import { Globe, Leaf, Mail, Phone } from "@/components/ui/icons";
import { SITE } from "@/constants/site";

export function TopBar() {
  return (
    <div className="bg-brand-600 text-[12px] text-white">
      <div className="container-page flex h-9 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <span data-icon-trigger className="flex items-center gap-2">
            <Leaf aria-hidden className="size-3.5 text-white" />
            50+ Years of Industry Experience
          </span>
          <span data-icon-trigger className="hidden items-center gap-2 md:flex">
            <Globe aria-hidden className="size-3.5 text-white" />
            Export partner: RTV Exports Pvt Ltd
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="hidden items-center gap-2 hover:underline sm:flex"
          >
            <Phone aria-hidden className="size-3.5 text-white" />
            {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="hidden items-center gap-2 hover:underline lg:flex">
            <Mail aria-hidden className="size-3.5 text-white" />
            {SITE.email}
          </a>
        </div>
      </div>
    </div>
  );
}
