import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PlanForm from "@/components/PlanForm";

export const metadata: Metadata = { title: "Plan a project", description: "Answer four short questions and get a suggested first release and price." };

export default function Plan() {
  return (
    <>
      <PageHeader eyebrow="Plan a project" title="Start with a brief." intro="Four short steps. We use your answers to suggest a first release, a fixed price and a date." />
      <section className="container-x mt-8 max-w-3xl"><PlanForm /></section>
    </>
  );
}
