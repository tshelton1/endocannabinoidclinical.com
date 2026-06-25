export type WellnessGoal =
  | "Relaxation"
  | "Focus"
  | "Sleep support"
  | "Mood lift"
  | "Calm"
  | "Energy";

export const WELLNESS_GOALS: WellnessGoal[] = [
  "Relaxation",
  "Focus",
  "Sleep support",
  "Mood lift",
  "Calm",
  "Energy",
];

export interface Terpene {
  id: string;
  name: string;
  aroma: string;
  goals: WellnessGoal[];
  /**
   * Educational copy only — not clinically validated.
   * REVIEW: Operator must approve all terpene descriptions before launch.
   */
  description: string[];
}

export const TERPENES: Terpene[] = [
  {
    id: "myrcene",
    name: "Myrcene",
    aroma: "Earthy, musky, herbal",
    goals: ["Relaxation", "Sleep support", "Calm"],
    description: [
      "Myrcene is among the most commonly occurring terpenes in cannabis and is also found in hops, mangoes, and lemongrass.",
      "Early research and anecdotal reports have explored associations with relaxing qualities, though findings remain preliminary and strain-specific.",
      "Many consumers note that strains higher in myrcene are often described as having a heavier, more calming character — a subjective observation, not a clinical claim.",
    ],
  },
  {
    id: "limonene",
    name: "Limonene",
    aroma: "Citrus, lemon, bright",
    goals: ["Mood lift", "Energy", "Focus"],
    description: [
      "Limonene gives citrus fruits their characteristic scent and appears frequently in cannabis cultivars with bright, zesty aroma profiles.",
      "Preliminary research has examined limonene in contexts related to mood and stress response, but evidence in cannabis-specific settings is still limited.",
      "Many users report that limonene-forward strains feel uplifting or energizing — subjective experiences that vary widely by individual and product.",
    ],
  },
  {
    id: "linalool",
    name: "Linalool",
    aroma: "Floral, lavender, soft spice",
    goals: ["Relaxation", "Calm", "Sleep support"],
    description: [
      "Linalool is the primary aromatic compound in lavender and contributes a familiar floral note to many cannabis strains.",
      "Laboratory and early clinical studies outside of cannabis have explored linalool in calming and sleep-related contexts, though direct cannabis applications require more research.",
      "It is commonly found alongside myrcene and is often associated — in consumer descriptions — with strains perceived as gentle or soothing.",
    ],
  },
  {
    id: "pinene",
    name: "Pinene",
    aroma: "Pine, forest, fresh resin",
    goals: ["Focus", "Energy"],
    description: [
      "Pinene is one of the most abundant terpenes in nature, responsible for the scent of pine needles and rosemary.",
      "Early research has noted exploratory associations with alertness and memory-related topics, but cannabis-specific conclusions are not yet established.",
      "Strains with prominent pinene aromas are often described by users as clear-headed or invigorating — a subjective impression, not a guaranteed effect.",
    ],
  },
  {
    id: "caryophyllene",
    name: "Caryophyllene",
    aroma: "Peppery, spicy, woody",
    goals: ["Calm", "Relaxation"],
    description: [
      "Caryophyllene contributes a distinctive peppery bite and is also found in black pepper, cloves, and cinnamon.",
      "It is notable in early research for its interaction with CB2 receptors, making it a subject of ongoing scientific interest — though implications for consumers remain educational, not prescriptive.",
      "Many users report that caryophyllene-rich strains feel grounding or steadying, but individual responses vary and should not be interpreted as therapeutic outcomes.",
    ],
  },
  {
    id: "terpinolene",
    name: "Terpinolene",
    aroma: "Floral, pine, hints of citrus",
    goals: ["Energy", "Mood lift", "Focus"],
    description: [
      "Terpinolene has a complex, multi-layered aroma and appears in smaller concentrations across a range of cannabis cultivars.",
      "Preliminary studies in non-cannabis contexts have explored varied associations, and its role in cannabis experiences is less well characterized than more common terpenes.",
      "Consumers sometimes describe terpinolene-forward strains as creative or stimulating, but evidence supporting specific wellness associations remains limited — treat descriptions as general education only.",
    ],
  },
];

/**
 * PLACEHOLDER DATA — do not publish as real directory entries.
 *
 * TODO: Real dispensary data requires license verification, state-by-state
 * legal review, and operator approval before going live. Cannabis advertising
 * and referral rules vary significantly by jurisdiction.
 */
export interface DispensaryEntry {
  id: string;
  name: string;
  city: string;
  state: string;
  website: string;
}

export const PLACEHOLDER_DISPENSARIES: DispensaryEntry[] = [
  {
    id: "placeholder-co",
    name: "Example Wellness Collective",
    city: "Denver",
    state: "CO",
    website: "https://example.com",
  },
  {
    id: "placeholder-ca",
    name: "Sample Botanicals",
    city: "Los Angeles",
    state: "CA",
    website: "https://example.com",
  },
  {
    id: "placeholder-or",
    name: "Demo Green Supply",
    city: "Portland",
    state: "OR",
    website: "https://example.com",
  },
  {
    id: "placeholder-ma",
    name: "Illustrative Herb Co.",
    city: "Boston",
    state: "MA",
    website: "https://example.com",
  },
];

export const US_STATES = [
  "All states",
  "CA",
  "CO",
  "MA",
  "OR",
] as const;
