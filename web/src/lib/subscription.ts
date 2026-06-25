/**
 * Subscription / paywall stub.
 *
 * TODO: Replace with real Stripe subscription integration before going live.
 * This module currently uses localStorage to simulate subscription state
 * for development and UI/UX testing only.
 */

const SUBSCRIPTION_KEY = "ecc_subscription_active";

export function hasActiveSubscription(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(SUBSCRIPTION_KEY) === "true";
}

export function activateSubscriptionStub(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SUBSCRIPTION_KEY, "true");
}

export function clearSubscriptionStub(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SUBSCRIPTION_KEY);
}
