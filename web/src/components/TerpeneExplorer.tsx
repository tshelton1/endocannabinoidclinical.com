"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "./Button";
import {
  PLACEHOLDER_DISPENSARIES,
  TERPENES,
  US_STATES,
  WELLNESS_GOALS,
  type WellnessGoal,
} from "@/lib/terpene-data";

function PageDisclaimer() {
  return (
    <div className="card border-accent/30 bg-surface/50 p-4 md:p-5">
      <p className="text-xs leading-relaxed text-text-tertiary">
        This page is for general education only. It does not diagnose, treat,
        or provide medical advice for any condition. Cannabis laws vary by
        state — confirm legality in your area. Consult a healthcare provider
        before using cannabis products, especially if you have a medical
        condition or take other medications.
      </p>
    </div>
  );
}

function WellnessGoalSelector({
  selected,
  onToggle,
}: {
  selected: WellnessGoal[];
  onToggle: (goal: WellnessGoal) => void;
}) {
  return (
    <div className="space-y-4">
      <p className="label-small">What are you curious about?</p>
      <div className="flex flex-wrap gap-3">
        {WELLNESS_GOALS.map((goal) => {
          const isActive = selected.includes(goal);
          return (
            <button
              key={goal}
              type="button"
              onClick={() => onToggle(goal)}
              className={`rounded-sm border px-4 py-2 text-sm transition-colors ${
                isActive
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border-subtle text-text-secondary hover:border-border-emphasis hover:text-text-primary"
              }`}
            >
              {goal}
            </button>
          );
        })}
      </div>
      {selected.length > 0 && (
        <p className="text-xs text-text-tertiary">
          Select one or more goals to filter terpene profiles below.
        </p>
      )}
    </div>
  );
}

function TerpeneCard({
  name,
  aroma,
  goals,
  description,
}: {
  name: string;
  aroma: string;
  goals: WellnessGoal[];
  description: string[];
}) {
  return (
    <article className="card p-6 md:p-8">
      <h3 className="text-xl text-text-primary">{name}</h3>
      <p className="mt-2 text-sm text-accent">{aroma}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {goals.map((goal) => (
          <span
            key={goal}
            className="rounded-sm border border-border-subtle px-2 py-0.5 text-xs text-text-secondary"
          >
            {goal}
          </span>
        ))}
      </div>
      <div className="mt-5 space-y-3">
        {description.map((paragraph, i) => (
          <p key={i} className="text-sm leading-relaxed text-text-secondary">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}

function DispensaryDirectory() {
  const [stateFilter, setStateFilter] = useState<string>("All states");

  const filtered = useMemo(() => {
    if (stateFilter === "All states") return PLACEHOLDER_DISPENSARIES;
    return PLACEHOLDER_DISPENSARIES.filter((d) => d.state === stateFilter);
  }, [stateFilter]);

  return (
    <section className="border-t border-border-subtle pt-16">
      <p className="label-small mb-4">General resource</p>
      <h2 className="mb-4 text-2xl text-text-primary md:text-3xl">
        Where to find terpene information near you
      </h2>
      <p className="mb-8 max-w-2xl text-sm leading-relaxed text-text-secondary">
        A general directory of licensed retailers that may provide terpene
        profile information. This is not a personalized recommendation and is
        not matched to any wellness goal or health-related input.
      </p>

      {/* TODO: Replace placeholder entries with verified, legally reviewed dispensary data */}
      <div className="mb-6 max-w-xs">
        <label htmlFor="state-filter" className="label-small mb-2 block">
          Filter by state
        </label>
        <select
          id="state-filter"
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="w-full rounded-sm border border-border-subtle bg-background px-4 py-3 text-sm text-text-primary focus:border-border-emphasis focus:outline-none"
        >
          {US_STATES.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map((entry) => (
          <div
            key={entry.id}
            className="card flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-medium text-text-primary">{entry.name}</p>
              <p className="text-sm text-text-secondary">
                {entry.city}, {entry.state}
              </p>
            </div>
            <a
              href={entry.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent hover:underline"
            >
              Visit website
            </a>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-text-tertiary">
        Placeholder entries shown for layout demonstration only. Real
        dispensary listings require license verification and state-by-state
        legal review before publication.
      </p>
    </section>
  );
}

function FreeGuideCTA() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: Connect to email service (Mailchimp, ConvertKit, or database)
    // TODO: Operator must write and approve the actual Terpene Guide PDF before launch
    setSubmitted(true);
  }

  return (
    <section className="border-t border-border-subtle pt-16">
      <div className="card card-emphasis p-8 md:p-10">
        <p className="label-small mb-4">Free download</p>
        <h2 className="mb-4 text-2xl text-text-primary">
          Get the free Terpene Guide PDF
        </h2>
        <p className="mb-8 max-w-xl text-sm leading-relaxed text-text-secondary">
          A general introduction to common cannabis terpenes, their aromas,
          and what early research has explored — written for curious consumers,
          not as medical guidance.
        </p>

        {submitted ? (
          <p className="text-sm text-accent">
            Thank you — we&apos;ll send the guide when it becomes available.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row sm:items-start"
          >
            <input
              type="email"
              required
              placeholder="your.email@example.com"
              className="flex-1 rounded-sm border border-border-subtle bg-background px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-border-emphasis focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-sm bg-accent px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent/90"
            >
              Send me the guide
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function TerpeneExplorerPro() {
  return (
    <section className="border-t border-border-subtle pt-16">
      <div className="card p-8 md:p-10">
        <p className="label-small mb-4">Go deeper</p>
        <h2 className="mb-2 text-2xl text-text-primary">Terpene Explorer Pro</h2>
        <p className="mb-6 text-sm text-text-secondary">
          <span className="font-serif text-2xl text-text-primary">$9</span>
          <span>/month</span>
          <span className="ml-3 inline-flex rounded-sm border border-border-emphasis px-2 py-0.5 text-xs uppercase tracking-wide text-text-secondary">
            Coming soon
          </span>
        </p>
        <ul className="mb-8 space-y-2 text-sm text-text-secondary">
          <li>Expanded terpene profiles and strain comparison guides</li>
          <li>Downloadable reference sheets for personal use</li>
          <li>Ad-free browsing experience</li>
        </ul>
        <Button href="/pricing" variant="secondary">
          View pricing &amp; join waitlist
        </Button>
        {/* TODO: Integrate Stripe subscription — same stub pattern as /pricing */}
      </div>
    </section>
  );
}

export function TerpeneExplorer() {
  const [selectedGoals, setSelectedGoals] = useState<WellnessGoal[]>([]);

  function toggleGoal(goal: WellnessGoal) {
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal],
    );
  }

  const filteredTerpenes = useMemo(() => {
    if (selectedGoals.length === 0) return TERPENES;
    return TERPENES.filter((terpene) =>
      terpene.goals.some((g) => selectedGoals.includes(g)),
    );
  }, [selectedGoals]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <p className="label-small mb-4">Terpene Guide</p>
      <h1 className="mb-4 text-2xl text-text-primary md:text-4xl">
        Understand what&apos;s actually in your cannabis
      </h1>
      <p className="mb-8 max-w-2xl text-base leading-relaxed text-text-secondary">
        Terpenes are the aromatic compounds that shape how a strain feels.
        Select what you&apos;re looking for to learn more — this is general
        education, not a personalized recommendation.
      </p>

      <div className="mb-10 rounded-sm border border-border-subtle bg-surface/30 px-4 py-3">
        <p className="text-xs text-text-tertiary">
          Looking for perioperative clinical guidance?{" "}
          <Link href="/lookup" className="text-accent hover:underline">
            Patient Lookup
          </Link>{" "}
          is a separate tool for licensed surgical and anesthesia teams — not
          general wellness education.
        </p>
      </div>

      <PageDisclaimer />

      <div className="mt-10">
        <WellnessGoalSelector
          selected={selectedGoals}
          onToggle={toggleGoal}
        />
        {selectedGoals.length > 0 && (
          <button
            type="button"
            onClick={() => setSelectedGoals([])}
            className="mt-3 text-xs text-text-tertiary hover:text-accent"
          >
            Clear selection
          </button>
        )}
      </div>

      <section className="mt-12">
        <p className="label-small mb-6">
          {selectedGoals.length === 0
            ? "All terpenes"
            : `Showing terpenes associated with: ${selectedGoals.join(", ")}`}
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {filteredTerpenes.map((terpene) => (
            <TerpeneCard key={terpene.id} {...terpene} />
          ))}
        </div>
        {filteredTerpenes.length === 0 && (
          <p className="text-sm text-text-secondary">
            No terpenes match the selected goals. Try selecting different
            options or clear your selection to browse all terpenes.
          </p>
        )}
      </section>

      <div className="mt-16">
        <DispensaryDirectory />
      </div>

      <div className="mt-16">
        <FreeGuideCTA />
      </div>

      <div className="mt-16">
        <TerpeneExplorerPro />
      </div>
    </div>
  );
}
