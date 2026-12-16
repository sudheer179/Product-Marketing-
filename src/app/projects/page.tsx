import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/site";

export const metadata: Metadata = { title: "Products", description: "Free and low-cost products built by Brightlane Digital." };

export default function Projects() {
  return (
    <>
      <PageHeader eyebrow="Products" title="Products we build for real, everyday jobs." intro="Some are ready to use today and others are in development. Ask to be notified and you'll hear from us first when they launch." />
      <section className="container-x mt-10 grid gap-5 md:grid-cols-3">
        {products.map((p) => <ProductCard key={p.slug} p={p} as="h2" />)}
      </section>
      <CtaBand />
    </>
  );
}
