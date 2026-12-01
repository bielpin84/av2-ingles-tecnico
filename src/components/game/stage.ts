/** Static class maps for the five stage colors (Tailwind needs literal names). */

export const STAGE_BG: Record<string, string> = {
  routine: "bg-stage-routine",
  action: "bg-stage-action",
  history: "bg-stage-history",
  result: "bg-stage-result",
  future: "bg-stage-future",
};

export const STAGE_TEXT: Record<string, string> = {
  routine: "text-stage-routine",
  action: "text-stage-action",
  history: "text-stage-history",
  result: "text-stage-result",
  future: "text-stage-future",
};

export const STAGE_SOFT: Record<string, string> = {
  routine: "bg-stage-routine/12",
  action: "bg-stage-action/12",
  history: "bg-stage-history/12",
  result: "bg-stage-result/20",
  future: "bg-stage-future/12",
};

export const STAGE_BORDER: Record<string, string> = {
  routine: "border-stage-routine/40",
  action: "border-stage-action/40",
  history: "border-stage-history/40",
  result: "border-stage-result/50",
  future: "border-stage-future/40",
};

/** Filled chips/circles: white ink everywhere except the yellow RESULT stage. */
export const STAGE_ON_FILL: Record<string, string> = {
  routine: "text-primary-foreground",
  action: "text-primary-foreground",
  history: "text-primary-foreground",
  result: "text-foreground",
  future: "text-primary-foreground",
};
