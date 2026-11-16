import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Granulated NPK, organic and soil conditioners, potash, water-soluble and specialty liquid fertilisers, bio-stimulants and custom formulations.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumb="Products"
        title="Our Products"
        subtitle="Trusted Nutrition for a Greener Tomorrow"
        description="A comprehensive range of high-quality fertilisers, specialty nutrients, and custom solutions for healthier soil, stronger crops, and higher yields."
        image={{ src: "/images/hero-plant-products.jpg", alt: "Granulated fertiliser, nutrient bottles, and green crop rows", position: "center 45%" }}
      />
      <ProductCatalog />
      <CtaBand
        className="mt-8"
        title="Let’s Grow a Healthier Tomorrow"
        text="Partner with us for reliable products and a more sustainable future."
        primary={{ label: "Enquire Now", href: "/contact#enquiry" }}
        image="/images/sugarcane-plant.jpg"
      />
    </>
  );
}
