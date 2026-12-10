"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/constants/site";

const field =
  "h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-[15px] text-white placeholder:text-white/75 transition-colors hover:border-white/40 focus:border-white focus:bg-white/15 focus:outline-2 focus:outline-offset-2 focus:outline-white";

/** Short enquiry form. Like the full form, it opens the visitor's email app with the message filled in. */
export function QuickEnquiry() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "-"}`,
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-3">
      <input name="name" required autoComplete="name" aria-label="Name" placeholder="Name *" className={field} />
      <input name="email" type="email" required autoComplete="email" aria-label="Email" placeholder="Email *" className={field} />
      <input name="phone" type="tel" autoComplete="tel" aria-label="Phone number" placeholder="Phone number" className={field} />
      <button
        type="submit"
        className="!mt-5 inline-flex h-12 items-center rounded-full bg-white px-7 text-[14.5px] font-semibold text-brand-800 transition-colors hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Send Enquiry
      </button>
      {opened && (
        <p role="status" className="text-[13px] text-white">
          Your email app should now open. Please press send there to complete your enquiry.
        </p>
      )}
    </form>
  );
}
