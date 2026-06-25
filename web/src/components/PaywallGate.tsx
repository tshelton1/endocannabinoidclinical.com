"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "./Button";
import {
  activateSubscriptionStub,
  hasActiveSubscription,
} from "@/lib/subscription";

interface PaywallGateProps {
  children: React.ReactNode;
}

export function PaywallGate({ children }: PaywallGateProps) {
  const [isSubscribed, setIsSubscribed] = useState<boolean | null>(null);

  useEffect(() => {
    setIsSubscribed(hasActiveSubscription());
  }, []);

  if (isSubscribed === null) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="card p-8 text-center text-text-secondary">
          Loading...
        </div>
      </div>
    );
  }

  if (!isSubscribed) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
        <div className="card card-emphasis p-8 md:p-12">
          <p className="label-small mb-4">Subscription required</p>
          <h1 className="mb-4 text-2xl text-text-primary md:text-3xl">
            Access the patient lookup tool
          </h1>
          <p className="mb-8 text-sm leading-relaxed text-text-secondary">
            The clinical lookup tool is available to subscribed clinicians.
            Subscription processing is not yet connected — join the waitlist
            on our pricing page, or use the development bypass below.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="/pricing" variant="primary">
              View pricing &amp; waitlist
            </Button>
            <Button href="/" variant="secondary">
              Return home
            </Button>
          </div>

          {/* TODO: Remove this stub bypass before production launch */}
          <div className="mt-10 border-t border-border-subtle pt-8">
            <p className="mb-4 text-xs text-text-tertiary">
              Development only — simulates an active subscription without Stripe:
            </p>
            <button
              type="button"
              onClick={() => {
                activateSubscriptionStub();
                setIsSubscribed(true);
              }}
              className="text-xs text-accent underline hover:no-underline"
            >
              Bypass paywall (dev stub)
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-text-tertiary">
          Already subscribed?{" "}
          <Link href="/pricing" className="text-accent hover:underline">
            Manage subscription
          </Link>{" "}
          {/* TODO: Link to Stripe customer portal when integrated */}
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
