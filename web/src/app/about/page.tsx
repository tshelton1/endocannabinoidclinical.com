import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Endocannabinoid Clinical — a perioperative reference tool built by a board-certified surgeon to address the clinical gap in managing cannabis-using surgical patients.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
      <p className="label-small mb-4">About</p>
      <h1 className="mb-8 text-2xl text-text-primary md:text-3xl">
        Built from clinical experience
      </h1>

      <div className="space-y-6 text-base leading-relaxed text-text-secondary">
        <p>
          Endocannabinoid Clinical is a perioperative decision-support reference
          tool designed for surgeons and anesthesiologists who manage
          cannabis-using patients in the surgical setting.
        </p>
        <p>
          The tool was developed by a board-certified general surgeon (DO) with
          direct clinical experience in medical cannabis. In practice, cannabis
          use among surgical patients is common and increasing, yet structured
          perioperative guidance remains scarce. Existing protocols rarely
          address the specific considerations that arise at the intersection
          of cannabis use, anesthesia, coagulation, and postoperative pain
          management.
        </p>
        <p>
          This reference organizes clinical considerations into three domains
          that matter most at the bedside: bleeding risk, anesthesia dosing,
          and postoperative opioid needs. It is intended to support — not
          replace — clinical judgment, institutional protocols, and direct
          communication with the anesthesia team.
        </p>
        <p>
          All clinical content is authored and reviewed by the operator. The
          tool reflects current understanding of cannabis-related perioperative
          considerations and will be updated as the evidence base evolves.
        </p>
      </div>
    </div>
  );
}
