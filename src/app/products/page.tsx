import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Liquid fertilizers, biostimulant products and specialty & customized products, including private label and contract manufacturing.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumb="Products"
        title="Our Products"
        subtitle="Liquid Fertilizers • Biostimulants • Specialty Products"
        description="Velmurugan Fertilizer Company Firm offers a range of fertilizer formulations, specialty nutrient products and bio stimulant solutions for agricultural applications and evolving market requirements."
        image={{ src: "/images/hero-products.jpg", alt: "Liquid fertilizer and biostimulant bottles on a table beside green crop rows", position: "center 68%" }}
      />

      <section className="bg-white py-10 sm:py-12">
        <div className="container-page [&>*]:max-w-[760px]">
          <p className="t-body">
            Our product portfolio includes nutrient-based formulations, plant-origin products, seaweed extracts,
            humic substances, amino acid products and specialty formulations in different product forms.
          </p>
          <p className="mt-3 t-body">
            We focus on product development, formulation, manufacturing and customized solutions to serve domestic
            and international customers.
          </p>
        </div>
      </section>

      <ProductCatalog />
      <CtaBand
        className="mt-8"
        title="Developing Products. Building Partnerships."
        text="We are committed to expanding our product portfolio, strengthening manufacturing capabilities and building long-term business relationships with customers in India and international markets."
      />
    </>
  );
}
