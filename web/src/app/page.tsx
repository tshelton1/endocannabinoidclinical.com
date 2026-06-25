import type { Metadata } from "next";
import {
  IconDroplet,
  IconMask,
  IconPill,
} from "@tabler/icons-react";
import { Button } from "@/components/Button";
import { FeatureCard } from "@/components/FeatureCard";

export const metadata: Metadata = {
  title: "Perioperative Reference for Cannabis-Using Surgical Patients",
  description:
    "A structured clinical reference for surgical and anesthesia teams managing cannabis-using patients before, during, and after surgery.",
};

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <p className="label-small mb-6">Perioperative Reference</p>
        <h1 className="max-w-3xl text-3xl text-text-primary md:text-5xl">
          Cannabis use changes how a patient responds to anesthesia and pain
          control.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg">
          A structured clinical reference for surgical and anesthesia teams
          managing cannabis-using patients before, during, and after surgery.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="/lookup" variant="primary">
            Start a patient lookup
          </Button>
          <Button href="/lookup" variant="secondary">
            View sample protocol
          </Button>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-surface">
        <div className="mx-auto grid max-w-6xl divide-y divide-border-subtle md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="p-8 md:p-10">
            <FeatureCard
              icon={<IconDroplet size={28} stroke={1.5} />}
              title="Bleeding risk"
              description="Flags for platelet and coagulation considerations"
              bare
            />
          </div>
          <div className="p-8 md:p-10">
            <FeatureCard
              icon={<IconMask size={28} stroke={1.5} />}
              title="Anesthesia dosing"
              description="Tolerance and titration considerations"
              bare
            />
          </div>
          <div className="p-8 md:p-10">
            <FeatureCard
              icon={<IconPill size={28} stroke={1.5} />}
              title="Postop opioid needs"
              description="Altered pain thresholds and higher opioid requirements in regular users"
              bare
            />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <p className="label-small mb-4">Why this exists</p>
        <h2 className="mb-8 text-2xl text-text-primary md:text-3xl">
          Filling a gap in perioperative guidance
        </h2>
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-text-secondary">
          <p>
            Cannabis use is increasingly common among surgical patients, yet
            standardized perioperative reference materials for managing these
            patients remain limited. Surgeons and anesthesiologists routinely
            encounter patients who use cannabis regularly, but lack a structured
            framework for assessing bleeding risk, anesthesia requirements, and
            postoperative pain management in this population.
          </p>
          <p>
            Existing institutional protocols rarely address cannabis-specific
            considerations in a systematic way. Clinical teams are often left
            to piece together guidance from scattered literature sources,
            informal experience, and ad hoc discussions — an approach that
            introduces inconsistency and uncertainty at a critical point in
            patient care.
          </p>
          <p>
            Endocannabinoid Clinical was built by a board-certified surgeon with
            direct clinical experience in medical cannabis to address this gap.
            It provides a structured reference for perioperative decision
            support — organized around the three domains that matter most at
            the bedside: bleeding risk, anesthesia dosing, and postoperative
            opioid needs.
          </p>
        </div>
      </section>
    </>
  );
}
