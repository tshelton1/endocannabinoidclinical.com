import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Endocannabinoid Clinical.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="June 25, 2025"
      sections={[
        {
          id: "introduction",
          title: "Introduction",
          content: (
            <>
              <p>
                Endocannabinoid Clinical (&quot;we,&quot; &quot;us,&quot; or
                &quot;our&quot;) operates the Endocannabinoid Clinical website
                and clinical reference tool. This Privacy Policy explains how we
                collect, use, and protect information when you use our services.
              </p>
              <p>
                By accessing or using our website, you agree to the collection
                and use of information in accordance with this policy.
              </p>
            </>
          ),
        },
        {
          id: "information-we-collect",
          title: "Information We Collect",
          content: (
            <>
              <p>
                <strong className="text-text-primary">
                  Information you provide:
                </strong>{" "}
                When you join our waitlist, subscribe, or contact us, we may
                collect your name, email address, and institutional affiliation
                if provided.
              </p>
              <p>
                <strong className="text-text-primary">
                  Patient lookup data:
                </strong>{" "}
                The patient lookup tool processes clinical input locally in your
                browser session. We do not store, transmit, or retain patient
                identifiers or lookup inputs on our servers unless explicitly
                stated otherwise in a future update.
              </p>
              <p>
                <strong className="text-text-primary">
                  Automatically collected information:
                </strong>{" "}
                We may collect standard web analytics data such as IP address,
                browser type, pages visited, and referring URLs through
                analytics services.
              </p>
            </>
          ),
        },
        {
          id: "how-we-use-information",
          title: "How We Use Information",
          content: (
            <>
              <p>We use collected information to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Provide and maintain our clinical reference tool</li>
                <li>Process subscriptions and waitlist registrations</li>
                <li>Send service-related communications</li>
                <li>Improve our website and user experience</li>
                <li>Comply with legal obligations</li>
              </ul>
            </>
          ),
        },
        {
          id: "data-sharing",
          title: "Data Sharing",
          content: (
            <>
              <p>
                We do not sell your personal information. We may share
                information with trusted service providers who assist in
                operating our website (such as payment processors and email
                services), subject to confidentiality obligations.
              </p>
              <p>
                We may disclose information if required by law or to protect
                our rights, safety, or the rights and safety of others.
              </p>
            </>
          ),
        },
        {
          id: "data-security",
          title: "Data Security",
          content: (
            <p>
              We implement reasonable technical and organizational measures to
              protect your information. However, no method of transmission over
              the Internet or electronic storage is completely secure, and we
              cannot guarantee absolute security.
            </p>
          ),
        },
        {
          id: "your-rights",
          title: "Your Rights",
          content: (
            <>
              <p>
                Depending on your jurisdiction, you may have the right to
                access, correct, delete, or restrict the processing of your
                personal information. To exercise these rights, contact us at the
                email address provided on our website.
              </p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies",
          content: (
            <p>
              We may use cookies and similar technologies to maintain session
              state, remember preferences, and analyze site usage. You can
              control cookie settings through your browser preferences.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to This Policy",
          content: (
            <p>
              We may update this Privacy Policy from time to time. Changes will
              be posted on this page with an updated revision date. Continued
              use of the service after changes constitutes acceptance of the
              updated policy.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          content: (
            <p>
              For questions about this Privacy Policy, please contact us through
              the contact information provided on our website.
            </p>
          ),
        },
      ]}
    />
  );
}
