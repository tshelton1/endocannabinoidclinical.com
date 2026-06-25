import type { Metadata } from "next";
import { LookupForm } from "@/components/LookupForm";
import { PaywallGate } from "@/components/PaywallGate";

export const metadata: Metadata = {
  title: "Patient Lookup",
  description:
    "Structured perioperative clinical reference for cannabis-using surgical patients — bleeding risk, anesthesia dosing, and postoperative opioid considerations.",
};

export default function LookupPage() {
  return (
    <PaywallGate>
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <p className="label-small mb-4">Patient lookup</p>
        <h1 className="mb-4 text-2xl text-text-primary md:text-3xl">
          Perioperative clinical reference
        </h1>
        <p className="mb-10 text-sm leading-relaxed text-text-secondary">
          Enter patient cannabis use details to generate structured clinical
          considerations across bleeding risk, anesthesia dosing, and
          postoperative pain management.
        </p>
        <LookupForm />
      </div>
    </PaywallGate>
  );
}
