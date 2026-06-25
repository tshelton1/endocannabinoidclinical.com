/**
 * COMPLIANCE REVIEW REQUIRED BEFORE LAUNCH
 *
 * Open items for operator review:
 *
 * 1. CANNABIS ADVERTISING / DISPENSARY REFERRAL
 *    Rules vary significantly by state. Real dispensary data, affiliate links,
 *    and any referral relationship require legal review before going live.
 *    Placeholder directory entries in terpene-data.ts must be replaced.
 *
 * 2. FTC HEALTH-CLAIM SUBSTANTIATION
 *    Any language suggesting therapeutic benefit is subject to FTC scrutiny.
 *    All copy on this page (terpene descriptions, CTAs, guide framing) must be
 *    reviewed and approved by the operator — placeholder content is structural
 *    only, not substantiated marketing copy.
 *
 * 3. AUDIENCE SEPARATION
 *    This page serves the general public (wellness education). /lookup serves
 *    licensed clinicians (perioperative decision support). Site navigation must
 *    keep these audiences clearly distinct — see Header nav and cross-links.
 *
 * 4. WELLNESS GOALS vs. MEDICAL CONDITIONS
 *    This tool uses approved wellness goal chips only — never condition/symptom
 *    input. Do not add free-text health queries or condition-matching logic.
 */

import type { Metadata } from "next";
import { TerpeneExplorer } from "@/components/TerpeneExplorer";

export const metadata: Metadata = {
  title: "Terpene Explorer — General Cannabis Education",
  description:
    "Learn about common cannabis terpenes and their aromas. Select general wellness goals to explore educational profiles — not medical advice or personalized recommendations.",
};

export default function TerpenesPage() {
  return <TerpeneExplorer />;
}
