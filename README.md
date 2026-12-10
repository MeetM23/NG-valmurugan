# Velmurugan Fertiliser Company – Website

Next.js (App Router) · TypeScript · Tailwind CSS v4 · PulsoIcon icons. All pages are statically prerendered and ready for Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build && npm start
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/manufacturing` | Manufacturing & Unit II |
| `/products` | Products (category filter) |
| `/international-business` | Domestic & International Business |
| `/contact` | Contact Us (enquiry form, map) |
| `/privacy-policy`, `/terms`, `/sitemap-page` | Footer pages (Privacy/Terms are placeholders) |
| `/quality`, `/infrastructure`, `/markets`, `/downloads` | Old URLs, redirected to the current pages |

## Structure

- `src/constants/site.ts` – company details and navigation.
- `src/components/layout` – top bar, header, footer.
- `src/components/sections` – home carousel, page heroes, CTA band, product catalog, enquiry forms.
- `src/components/ui` – button, section titles, social icons, icons, reveal and count-up helpers.
- `public/images` – photos and logos (`logo-mark.png` is the transparent emblem used in the header and footer).

## Things to replace before launch

- **Images** – several images are illustrations rather than real photos of the facility. Replace them with original photos under the same filenames; nothing else needs to change.
- **Enquiry form** – there is no backend. Submitting opens the visitor's email app with the enquiry pre-filled (`export@` for export enquiries, otherwise `info@`). Replace `handleSubmit` in `EnquiryForm.tsx` with an API call / Server Action when a mail or CRM service is available.
- **Social links** – `SITE.social` currently points to the platforms' home pages.
- **Privacy Policy / Terms** – add the real legal text.
