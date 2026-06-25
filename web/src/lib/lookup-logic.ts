/**
 * CLINICAL CONTENT PLACEHOLDER
 *
 * The logic and text below are structural placeholders only.
 * Actual clinical content must be authored and reviewed by the
 * board-certified surgeon operator before this tool goes live.
 * Do NOT treat these outputs as clinically validated guidance.
 */

export type FrequencyOfUse = "daily" | "weekly" | "occasional" | "unknown";
export type MethodOfUse = "smoked-vaped" | "edible" | "both" | "unknown";
export type ProcedureType =
  | "general-surgery"
  | "orthopedic"
  | "cardiac"
  | "other";
export type AnesthesiaType = "general" | "regional" | "local-sedation";

export interface LookupInput {
  frequency: FrequencyOfUse;
  method: MethodOfUse;
  hoursSinceLastUse: number | null;
  procedureType: ProcedureType;
  anesthesiaType: AnesthesiaType;
}

export type RiskLevel =
  | "Standard precaution"
  | "Elevated consideration"
  | "Discuss with anesthesia team";

export interface CategoryResult {
  level: RiskLevel;
  context: string[];
}

export interface LookupResult {
  bleedingRisk: CategoryResult;
  anesthesiaDosing: CategoryResult;
  postopOpioidNeeds: CategoryResult;
}

function isRegularUser(frequency: FrequencyOfUse): boolean {
  return frequency === "daily" || frequency === "weekly";
}

function isRecentUse(hours: number | null): boolean {
  if (hours === null) return false;
  return hours < 24;
}

function getBleedingRisk(input: LookupInput): CategoryResult {
  const regular = isRegularUser(input.frequency);
  const recent = isRecentUse(input.hoursSinceLastUse);
  const smoked =
    input.method === "smoked-vaped" || input.method === "both";

  if (regular && (recent || smoked)) {
    return {
      level: "Discuss with anesthesia team",
      context: [
        "Regular cannabis use, particularly via inhalation, may warrant closer attention to platelet function and coagulation status.",
        "Consider documenting use history in the preoperative assessment and flagging for the anesthesia team if invasive or high-bleeding-risk procedures are planned.",
        "Institutional protocols and individual patient factors should guide any preoperative testing decisions.",
      ],
    };
  }

  if (regular || recent) {
    return {
      level: "Elevated consideration",
      context: [
        "Cannabis use may influence coagulation pathways; the clinical significance varies by frequency, route, and timing of last use.",
        "A brief discussion with the anesthesia team about recent use is reasonable before proceeding.",
        "No universal screening protocol exists — follow your institution's guidelines for preoperative coagulation assessment.",
      ],
    };
  }

  return {
    level: "Standard precaution",
    context: [
      "With infrequent or unknown use patterns, standard perioperative bleeding precautions generally apply.",
      "Document cannabis use in the medical record as you would any relevant social history.",
      "Escalate to the anesthesia team if the procedure carries elevated bleeding risk or if patient history is unclear.",
    ],
  };
}

function getAnesthesiaDosing(input: LookupInput): CategoryResult {
  const regular = isRegularUser(input.frequency);
  const recent = isRecentUse(input.hoursSinceLastUse);

  if (regular && input.anesthesiaType === "general") {
    return {
      level: "Discuss with anesthesia team",
      context: [
        "Regular cannabis users may exhibit altered sensitivity to anesthetic agents, and induction requirements can vary.",
        "Tolerance patterns differ by route of use and individual patient factors — a standardized adjustment is not established.",
        "Anesthesia teams should be aware of use history before general anesthesia, particularly for daily or weekly users.",
      ],
    };
  }

  if (regular || recent) {
    return {
      level: "Elevated consideration",
      context: [
        "Cannabis use may affect anesthetic depth and emergence characteristics; titration based on clinical response is appropriate.",
        "Recent use within the perioperative window may influence induction and maintenance planning.",
        "Regional or local techniques with sedation may reduce some considerations, but the anesthesia team should still be informed.",
      ],
    };
  }

  return {
    level: "Standard precaution",
    context: [
      "For occasional or unknown use, standard anesthetic protocols generally apply.",
      "Include cannabis use in the preoperative history so the anesthesia team has full context.",
      "Monitor for unexpected responses as you would with any patient, and adjust titration based on clinical observation.",
    ],
  };
}

function getPostopOpioidNeeds(input: LookupInput): CategoryResult {
  const regular = isRegularUser(input.frequency);

  if (regular) {
    return {
      level: "Discuss with anesthesia team",
      context: [
        "Regular cannabis users may experience altered pain thresholds and potentially higher postoperative analgesic requirements.",
        "Multimodal pain strategies should be considered early in the perioperative plan rather than relying solely on opioid escalation.",
        "Pain management expectations should be discussed with the patient preoperatively, and the acute pain service consulted when available.",
      ],
    };
  }

  if (input.frequency === "occasional") {
    return {
      level: "Elevated consideration",
      context: [
        "Even occasional use may influence postoperative pain perception, though the effect is generally less pronounced than in regular users.",
        "Standard multimodal analgesia protocols are a reasonable starting point, with readiness to adjust based on clinical response.",
        "Document baseline pain scores and reassess frequently in the immediate postoperative period.",
      ],
    };
  }

  return {
    level: "Standard precaution",
    context: [
      "With unknown use history, apply standard postoperative pain management protocols.",
      "If pain control is inadequate despite conventional measures, consider whether undisclosed cannabis use may be a contributing factor.",
      "Follow institutional acute pain management guidelines and consult the anesthesia or pain service as needed.",
    ],
  };
}

export function evaluatePatient(input: LookupInput): LookupResult {
  return {
    bleedingRisk: getBleedingRisk(input),
    anesthesiaDosing: getAnesthesiaDosing(input),
    postopOpioidNeeds: getPostopOpioidNeeds(input),
  };
}
