import type { Metadata } from "next";
import { PricingContent } from "@/components/PricingContent";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Subscription plans for individual clinicians and institutional departments — perioperative cannabis reference tool.",
};

export default function PricingPage() {
  return <PricingContent />;
}
