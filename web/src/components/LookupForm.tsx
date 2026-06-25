"use client";

import { useState, type FormEvent } from "react";
import {
  evaluatePatient,
  type AnesthesiaType,
  type FrequencyOfUse,
  type LookupInput,
  type LookupResult,
  type MethodOfUse,
  type ProcedureType,
  type RiskLevel,
} from "@/lib/lookup-logic";

const frequencyOptions: { value: FrequencyOfUse; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "occasional", label: "Occasional" },
  { value: "unknown", label: "Unknown" },
];

const methodOptions: { value: MethodOfUse; label: string }[] = [
  { value: "smoked-vaped", label: "Smoked / vaped" },
  { value: "edible", label: "Edible" },
  { value: "both", label: "Both" },
  { value: "unknown", label: "Unknown" },
];

const procedureOptions: { value: ProcedureType; label: string }[] = [
  { value: "general-surgery", label: "General surgery" },
  { value: "orthopedic", label: "Orthopedic" },
  { value: "cardiac", label: "Cardiac" },
  { value: "other", label: "Other" },
];

const anesthesiaOptions: { value: AnesthesiaType; label: string }[] = [
  { value: "general", label: "General" },
  { value: "regional", label: "Regional" },
  { value: "local-sedation", label: "Local with sedation" },
];

const riskLevelStyles: Record<RiskLevel, string> = {
  "Standard precaution": "text-text-secondary border-border-subtle",
  "Elevated consideration": "text-accent border-border-emphasis",
  "Discuss with anesthesia team": "text-accent border-accent",
};

function ResultSection({
  title,
  result,
}: {
  title: string;
  result: LookupResult["bleedingRisk"];
}) {
  return (
    <div className="card p-6 md:p-8">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg text-text-primary">{title}</h3>
        <span
          className={`inline-flex self-start rounded-sm border px-3 py-1 text-xs font-medium uppercase tracking-wide ${riskLevelStyles[result.level]}`}
        >
          {result.level}
        </span>
      </div>
      <ul className="space-y-3">
        {result.context.map((sentence, i) => (
          <li
            key={i}
            className="text-sm leading-relaxed text-text-secondary"
          >
            {sentence}
          </li>
        ))}
      </ul>
    </div>
  );
}

const selectClassName =
  "w-full rounded-sm border border-border-subtle bg-background px-4 py-3 text-sm text-text-primary focus:border-border-emphasis focus:outline-none";

const labelClassName = "label-small mb-2 block";

export function LookupForm() {
  const [result, setResult] = useState<LookupResult | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const hoursRaw = form.get("hoursSinceLastUse") as string;
    const hoursParsed = hoursRaw === "" ? null : Number(hoursRaw);

    const input: LookupInput = {
      frequency: form.get("frequency") as FrequencyOfUse,
      method: form.get("method") as MethodOfUse,
      hoursSinceLastUse: hoursParsed,
      procedureType: form.get("procedureType") as ProcedureType,
      anesthesiaType: form.get("anesthesiaType") as AnesthesiaType,
    };

    setResult(evaluatePatient(input));
  }

  return (
    <div className="space-y-10">
      <div className="card border-accent/30 bg-surface/50 p-4 md:p-5">
        <p className="text-xs leading-relaxed text-text-tertiary">
          This tool provides general clinical considerations based on patterns
          in the literature. It does not replace clinical judgment, your
          institution&apos;s protocols, or a documented discussion with the
          anesthesia team.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="frequency" className={labelClassName}>
              Frequency of use
            </label>
            <select
              id="frequency"
              name="frequency"
              required
              defaultValue="unknown"
              className={selectClassName}
            >
              {frequencyOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="method" className={labelClassName}>
              Method of use
            </label>
            <select
              id="method"
              name="method"
              required
              defaultValue="unknown"
              className={selectClassName}
            >
              {methodOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="hoursSinceLastUse" className={labelClassName}>
              Estimated time since last use (hours)
            </label>
            <input
              id="hoursSinceLastUse"
              name="hoursSinceLastUse"
              type="number"
              min="0"
              placeholder="e.g. 12"
              className={selectClassName}
            />
          </div>

          <div>
            <label htmlFor="procedureType" className={labelClassName}>
              Planned procedure type
            </label>
            <select
              id="procedureType"
              name="procedureType"
              required
              defaultValue="general-surgery"
              className={selectClassName}
            >
              {procedureOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="anesthesiaType" className={labelClassName}>
              Anesthesia type planned
            </label>
            <select
              id="anesthesiaType"
              name="anesthesiaType"
              required
              defaultValue="general"
              className={selectClassName}
            >
              {anesthesiaOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-sm bg-accent px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent/90 sm:w-auto"
        >
          Generate clinical considerations
        </button>
      </form>

      {result && (
        <div className="space-y-6 border-t border-border-subtle pt-10">
          <div>
            <p className="label-small mb-2">Results</p>
            <h2 className="text-xl text-text-primary md:text-2xl">
              Perioperative considerations
            </h2>
          </div>
          <ResultSection title="Bleeding risk" result={result.bleedingRisk} />
          <ResultSection
            title="Anesthesia dosing"
            result={result.anesthesiaDosing}
          />
          <ResultSection
            title="Postop opioid needs"
            result={result.postopOpioidNeeds}
          />
        </div>
      )}
    </div>
  );
}
