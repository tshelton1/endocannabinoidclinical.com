"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";

function WaitlistForm({ tier }: { tier: string }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: Connect to email capture service (e.g. ConvertKit, Mailchimp)
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="text-sm text-accent">
        Thank you — we&apos;ll notify you when {tier} subscriptions are
        available.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3">
      <input
        type="email"
        required
        placeholder="your.email@hospital.org"
        className="w-full rounded-sm border border-border-subtle bg-background px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-border-emphasis focus:outline-none"
      />
      <button
        type="submit"
        className="w-full rounded-sm border border-border-emphasis px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
      >
        Join waitlist
      </button>
    </form>
  );
}

interface PricingTierProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  recommended?: boolean;
}

function PricingTier({
  name,
  price,
  period,
  features,
  recommended = false,
}: PricingTierProps) {
  return (
    <div
      className={`card flex flex-col p-8 ${recommended ? "card-emphasis border-accent" : ""}`}
    >
      {recommended && (
        <span className="label-small mb-4">Recommended</span>
      )}
      <h2 className="text-xl text-text-primary">{name}</h2>
      <div className="mt-4 mb-6">
        <span className="font-serif text-3xl text-text-primary">{price}</span>
        <span className="text-sm text-text-secondary">{period}</span>
      </div>
      <span className="mb-6 inline-flex self-start rounded-sm border border-border-emphasis px-3 py-1 text-xs uppercase tracking-wide text-text-secondary">
        Coming soon
      </span>
      <ul className="mb-2 flex-1 space-y-3">
        {features.map((feature) => (
          <li
            key={feature}
            className="text-sm leading-relaxed text-text-secondary"
          >
            {feature}
          </li>
        ))}
      </ul>
      <WaitlistForm tier={name} />
    </div>
  );
}

export function PricingContent() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <p className="label-small mb-4">Pricing</p>
      <h1 className="mb-4 text-2xl text-text-primary md:text-3xl">
        Clinical reference access
      </h1>
      <p className="mb-12 max-w-2xl text-sm leading-relaxed text-text-secondary">
        Subscription plans for individual clinicians and institutional
        departments. Payment processing is not yet connected — join the waitlist
        to be notified at launch.
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        <PricingTier
          name="Individual clinician"
          price="$25"
          period="/month"
          features={[
            "Unlimited patient lookups",
            "Sample protocol downloads",
            "Regular content updates",
          ]}
        />
        <PricingTier
          name="Institutional / department"
          price="$350"
          period="/month"
          features={[
            "Unlimited seats for one department",
            "Downloadable protocol PDFs",
            "Priority content updates",
            "Department-wide access management",
          ]}
          recommended
        />
      </div>

      <p className="mt-12 text-xs text-text-tertiary">
        {/* TODO: Integrate Stripe Checkout and Customer Portal before launch */}
        Stripe payment integration pending. All plans currently in pre-launch
        waitlist mode.
      </p>
    </div>
  );
}
