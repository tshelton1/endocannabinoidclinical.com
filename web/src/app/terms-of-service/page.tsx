import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Endocannabinoid Clinical.",
};

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      title="Terms of Service"
      lastUpdated="June 25, 2025"
      sections={[
        {
          id: "acceptance",
          title: "Acceptance of Terms",
          content: (
            <>
              <p>
                By accessing or using Endocannabinoid Clinical (&quot;the
                Service&quot;), you agree to be bound by these Terms of Service.
                If you do not agree to these terms, do not use the Service.
              </p>
              <p>
                The Service is intended for licensed healthcare professionals
                and institutional users. By using the Service, you represent
                that you are authorized to access clinical reference materials
                in your professional capacity.
              </p>
            </>
          ),
        },
        {
          id: "clinical-disclaimer",
          title: "Clinical Disclaimer",
          content: (
            <>
              <div className="card border-accent/40 p-5">
                <p className="mb-4 font-medium text-text-primary">
                  Important — Read Before Use
                </p>
                <p className="mb-4">
                  Endocannabinoid Clinical is an{" "}
                  <strong className="text-text-primary">
                    educational and clinical reference tool only
                  </strong>
                  . It is not a substitute for clinical judgment, medical
                  advice, professional training, or your institution&apos;s
                  established protocols.
                </p>
                <p className="mb-4">
                  The information provided through this Service is general in
                  nature and based on patterns described in the medical
                  literature. It does not account for individual patient
                  factors, comorbidities, medication interactions, or
                  institution-specific policies that may materially affect
                  clinical decision-making.
                </p>
                <p className="mb-4">
                  You must always exercise independent clinical judgment and
                  follow your institution&apos;s guidelines. A documented
                  discussion with the anesthesia team is required for
                  perioperative decisions — this tool does not replace that
                  process.
                </p>
                <p>
                  The operator of Endocannabinoid Clinical is{" "}
                  <strong className="text-text-primary">
                    not liable for any clinical decisions
                  </strong>{" "}
                  made using this tool, including but not limited to anesthesia
                  management, surgical planning, pain control strategies, or
                  patient outcomes. Use of this Service is at your own
                  professional risk and responsibility.
                </p>
              </div>
            </>
          ),
        },
        {
          id: "description-of-service",
          title: "Description of Service",
          content: (
            <p>
              Endocannabinoid Clinical provides structured perioperative
              reference information for healthcare professionals managing
              cannabis-using surgical patients. The Service includes a patient
              lookup tool, protocol references, and related educational
              content. Content is subject to update as the clinical evidence
              base evolves.
            </p>
          ),
        },
        {
          id: "subscriptions",
          title: "Subscriptions and Payment",
          content: (
            <>
              <p>
                Access to certain features requires a paid subscription.
                Subscription terms, pricing, and billing cycles are described on
                our Pricing page.
              </p>
              <p>
                {/* TODO: Update with Stripe-specific terms when payment integration is live */}
                Payment processing terms will be updated when Stripe integration
                is activated. Subscriptions may be cancelled according to the
                terms presented at the time of purchase.
              </p>
            </>
          ),
        },
        {
          id: "acceptable-use",
          title: "Acceptable Use",
          content: (
            <>
              <p>You agree not to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Use the Service for any purpose other than legitimate clinical
                  reference in a professional healthcare setting
                </li>
                <li>
                  Reproduce, distribute, or resell Service content without
                  authorization
                </li>
                <li>
                  Attempt to reverse engineer, scrape, or extract the clinical
                  logic or content database
                </li>
                <li>
                  Share subscription credentials outside your authorized
                  institutional seats
                </li>
                <li>Use the Service in violation of applicable law</li>
              </ul>
            </>
          ),
        },
        {
          id: "intellectual-property",
          title: "Intellectual Property",
          content: (
            <p>
              All content, design, clinical frameworks, and software comprising
              the Service are owned by Endocannabinoid Clinical or its
              licensors. Your subscription grants a limited, non-exclusive,
              non-transferable license to access the Service for its intended
              professional use.
            </p>
          ),
        },
        {
          id: "disclaimer-of-warranties",
          title: "Disclaimer of Warranties",
          content: (
            <p>
              THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS
              AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR
              IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF
              MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, OR
              NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE
              UNINTERRUPTED, ERROR-FREE, OR CLINICALLY COMPLETE FOR ALL
              SCENARIOS.
            </p>
          ),
        },
        {
          id: "limitation-of-liability",
          title: "Limitation of Liability",
          content: (
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, ENDOCANNABINOID CLINICAL
              AND ITS OPERATOR SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
              SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT
              LIMITED TO DAMAGES ARISING FROM CLINICAL DECISIONS, PATIENT
              OUTCOMES, OR RELIANCE ON SERVICE CONTENT. OUR TOTAL LIABILITY FOR
              ANY CLAIM ARISING FROM YOUR USE OF THE SERVICE SHALL NOT EXCEED
              THE AMOUNT YOU PAID FOR THE SERVICE IN THE TWELVE MONTHS
              PRECEDING THE CLAIM.
            </p>
          ),
        },
        {
          id: "termination",
          title: "Termination",
          content: (
            <p>
              We may suspend or terminate your access to the Service at any time
              for violation of these Terms or for any other reason at our
              discretion. Upon termination, your right to use the Service
              ceases immediately.
            </p>
          ),
        },
        {
          id: "governing-law",
          title: "Governing Law",
          content: (
            <p>
              These Terms shall be governed by and construed in accordance with
              the laws of the jurisdiction in which the operator is located,
              without regard to conflict of law principles.
            </p>
          ),
        },
        {
          id: "changes-to-terms",
          title: "Changes to Terms",
          content: (
            <p>
              We reserve the right to modify these Terms at any time. Updated
              Terms will be posted on this page with a revised date. Continued
              use of the Service after changes constitutes acceptance of the
              modified Terms.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          content: (
            <p>
              For questions about these Terms of Service, please contact us
              through the contact information provided on our website.
            </p>
          ),
        },
      ]}
    />
  );
}
