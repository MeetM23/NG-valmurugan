"use client";

import { InViewIcon } from "@/components/ui/InViewIcon";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ChevronDown, Loader2, Send } from "@/components/ui/icons";
import { INQUIRY_TYPES, SITE } from "@/constants/site";

export { INQUIRY_TYPES };

const MAX_MESSAGE = 500;

const fieldCls =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-[16px] text-ink placeholder:text-muted/70 transition-colors hover:border-ink/25 focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-600/15 sm:text-[14.5px]";
const labelCls = "mb-2 block text-[13px] font-medium text-ink";

interface EnquiryFormProps {
  selectedType?: string;
  onTypeChange?: (type: string) => void;
}

/**
 * Enquiry form. Composes a pre-filled email in the visitor's mail client
 * addressed to the appropriate company inbox.
 */
export function EnquiryForm({ selectedType, onTypeChange }: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [localType, setLocalType] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "composed">("idle");

  const inquiryType = selectedType !== undefined ? selectedType : localType;
  const setInquiryType = (val: string) => {
    setLocalType(val);
    onTypeChange?.(val);
    if (errors.inquiryType) setErrors((prev) => ({ ...prev, inquiryType: "" }));
  };

  function validate(): Record<string, string> {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    if (!email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!phone.trim()) next.phone = "Please enter your phone number.";
    if (!inquiryType) next.inquiryType = "Please select an enquiry type.";
    if (!message.trim()) next.message = "Please enter your message.";
    if (!agreed) next.agreed = "Please accept the Terms & Conditions and Privacy Policy.";
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    const type = inquiryType || "Product Enquiries";
    const to = SITE.email;
    const body = [
      `Name: ${name.trim()}`,
      `Company: ${company.trim() || "-"}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Country: ${country || "-"}`,
      `Enquiry type: ${type}`,
      "",
      message.trim(),
    ].join("\n");

    window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Website enquiry – ${type}`)}&body=${encodeURIComponent(body)}`;
    setTimeout(() => setStatus("composed"), 250);
  }

  const clearError = (key: string) => {
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="enquiry-title"
      className="rounded-[20px] border border-line bg-white p-6 text-ink shadow-[0_24px_48px_-28px_rgba(12,31,21,0.25)] sm:p-8"
    >
      <h2 id="enquiry-title" className="text-[24px] font-semibold leading-tight tracking-[-0.022em] text-brand-800 sm:text-[26px]">
        Send Us a Query
      </h2>
      <p className="mt-1 text-[13px] text-muted">Fields marked with * are required.</p>

      <div className="mt-5 grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            Full Name <span aria-hidden className="text-brand-700">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError("name");
            }}
            aria-invalid={Boolean(errors.name)}
            placeholder="Enter your name"
            className={`${fieldCls} ${errors.name ? "!border-red-700 ring-2 ring-red-700/15" : ""}`}
          />
          {errors.name && <p className="mt-1.5 text-[12.5px] font-medium text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="company" className={labelCls}>
            Company Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter company name"
            className={fieldCls}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelCls}>
            Email Address <span aria-hidden className="text-brand-700">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
            }}
            aria-invalid={Boolean(errors.email)}
            placeholder="Enter your email"
            className={`${fieldCls} ${errors.email ? "!border-red-700 ring-2 ring-red-700/15" : ""}`}
          />
          {errors.email && <p className="mt-1.5 text-[12.5px] font-medium text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={labelCls}>
            Phone Number <span aria-hidden className="text-brand-700">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearError("phone");
            }}
            aria-invalid={Boolean(errors.phone)}
            placeholder="Enter your phone number"
            className={`${fieldCls} ${errors.phone ? "!border-red-700 ring-2 ring-red-700/15" : ""}`}
          />
          {errors.phone && <p className="mt-1.5 text-[12.5px] font-medium text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="country" className={labelCls}>
            Country
          </label>
          <input
            id="country"
            name="country"
            type="text"
            autoComplete="country-name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Enter your country"
            className={fieldCls}
          />
        </div>

        <div>
          <label htmlFor="inquiryType" className={labelCls}>
            Enquiry Type <span aria-hidden className="text-brand-700">*</span>
          </label>
          <div data-icon-trigger className="relative">
            <select
              id="inquiryType"
              name="inquiryType"
              required
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value)}
              aria-invalid={Boolean(errors.inquiryType)}
              className={`${fieldCls} appearance-none pr-9 ${inquiryType ? "text-ink" : "text-muted"} ${
                errors.inquiryType ? "!border-red-700 ring-2 ring-red-700/15" : ""
              }`}
            >
              <option value="" disabled>
                Select enquiry type
              </option>
              {INQUIRY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </div>
          {errors.inquiryType && <p className="mt-1.5 text-[12.5px] font-medium text-red-700">{errors.inquiryType}</p>}
        </div>

        <div className="sm:col-span-2">
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="message" className="text-[12.5px] font-medium text-ink">
              Your Message <span aria-hidden className="text-brand-700">*</span>
            </label>
            <span className="text-[11.5px] text-muted">
              {message.length}/{MAX_MESSAGE}
            </span>
          </div>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clearError("message");
            }}
            aria-invalid={Boolean(errors.message)}
            placeholder="Tell us how we can help you…"
            className={`${fieldCls} h-auto resize-y py-2.5 ${
              errors.message ? "!border-red-700 ring-2 ring-red-700/15" : ""
            }`}
          />
          {errors.message && <p className="mt-1.5 text-[12.5px] font-medium text-red-700">{errors.message}</p>}
        </div>
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              clearError("agreed");
            }}
            className="mt-0.5 size-4 shrink-0 accent-[var(--color-brand-600)]"
          />
          <span>
            I agree to the{" "}
            <Link href="/terms" className="font-medium text-brand-600 underline hover:text-ink">
              Terms &amp; Conditions
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="font-medium text-brand-600 underline hover:text-ink">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.agreed && (
          <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-red-700">
            <InViewIcon name="alert" aria-hidden className="size-3.5 shrink-0" />
            {errors.agreed}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 text-[14.5px] font-medium text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 aria-hidden animated={false} className="size-4 animate-spin" />
            Opening Email…
          </>
        ) : (
          <>
            <Send aria-hidden className="size-4" />
            Send Enquiry
          </>
        )}
      </button>

      {status === "composed" && (
        <p
          role="status"
          className="mt-4 flex items-start gap-2 rounded-xl border border-brand-100 bg-brand-50 p-3.5 text-[12.5px] leading-snug text-brand-800"
        >
          <InViewIcon name="check" aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
          <span>Your email app should now open with this enquiry pre-filled. Please press send there to complete it.</span>
        </p>
      )}
    </form>
  );
}
