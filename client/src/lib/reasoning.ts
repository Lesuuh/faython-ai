export type ReasoningMode = "fast" | "advanced" | "deep";

export const REASONING_MODES: {
  value: ReasoningMode;
  label: string;
  description: string;
}[] = [
  {
    value: "fast",
    label: "Fast",
    description: "Quick answers, outlines and brainstorming.",
  },
  {
    value: "advanced",
    label: "Advanced",
    description: "Balanced support for research and academic writing.",
  },
  {
    value: "deep",
    label: "Deep Reasoning",
    description: "Thorough analysis of complex topics and decisions.",
  },
];
