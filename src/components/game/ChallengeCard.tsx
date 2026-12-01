import {
  Activity,
  ArrowRight,
  Bug,
  CalendarClock,
  CheckCircle2,
  FileText,
  Lightbulb,
  MessageSquare,
  Users,
  XCircle,
} from "lucide-react";
import { FLAG_LABELS, SOURCE_META, type Challenge, type Phase } from "@/game/content";
import { STAGE_BG, STAGE_BORDER, STAGE_ON_FILL, STAGE_SOFT } from "./stage";

const SOURCE_ICON = {
  documentation: FileText,
  chat: MessageSquare,
  meeting: Users,
  "bug-report": Bug,
  status: Activity,
  planning: CalendarClock,
} as const;

interface Props {
  phase: Phase;
  challenge: Challenge;
  challengeNumber: number;
  challengeCount: number;
  selected: number | null;
  result: "correct" | "wrong" | null;
  hintUsed: boolean;
  phaseComplete: boolean;
  nextPhaseTitle: string | null;
  onSelect: (index: number) => void;
  onHint: () => void;
  onContinue: () => void;
}

export function ChallengeCard({
  phase,
  challenge,
  challengeNumber,
  challengeCount,
  selected,
  result,
  hintUsed,
  phaseComplete,
  nextPhaseTitle,
  onSelect,
  onHint,
  onContinue,
}: Props) {
  const [before, after] = challenge.text.split("______");
  const SourceIcon = SOURCE_ICON[challenge.source];
  const filled = result === "correct" && selected !== null ? challenge.options[selected] : null;

  return (
    <section className="card-soft anim-fade-up rounded-2xl p-5 sm:p-7" key={challenge.id}>
      {/* Phase meta */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${STAGE_BG[phase.id]} ${STAGE_ON_FILL[phase.id]}`}
        >
          {phase.title}
        </span>
        <span className="rounded-full border border-border bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground">
          {phase.form}
        </span>
        <span className="ml-auto font-mono text-xs text-muted-foreground">
          {challengeNumber}/{challengeCount}
        </span>
      </div>

      {/* Source context */}
      <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
        <SourceIcon className="h-3.5 w-3.5" />
        <span className="font-semibold tracking-wide uppercase">{challenge.sourceLabel}</span>
      </div>

      {/* Situation: chat bubble or document line */}
      {challenge.speaker ? (
        <div className="mt-3 flex items-start gap-3 rounded-2xl rounded-tl-sm border border-border bg-muted/60 p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-display text-xs font-bold text-primary-foreground">
            {challenge.speaker.charAt(0)}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground">{challenge.speaker}</p>
            <p className="mt-1 font-display text-lg leading-relaxed text-foreground sm:text-xl">
              {before}
              <span
                className={`mx-1 inline-flex min-w-24 justify-center rounded-md border-b-2 px-2 font-mono text-base ${
                  filled
                    ? "border-solid border-success bg-success/12 text-success"
                    : "border-dashed border-foreground/40 text-muted-foreground/60"
                }`}
              >
                {filled ?? "______"}
              </span>
              {after}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-3 font-display text-xl leading-relaxed text-foreground sm:text-2xl">
          {before}
          <span
            className={`mx-1 inline-flex min-w-24 justify-center rounded-md border-b-2 px-2 font-mono text-lg ${
              filled
                ? "border-solid border-success bg-success/12 text-success"
                : "border-dashed border-foreground/40 text-muted-foreground/60"
            }`}
          >
            {filled ?? "______"}
          </span>
          {after}
        </p>
      )}

      {/* Options */}
      <div
        className={`mt-6 grid gap-3 sm:grid-cols-2 ${result === "correct" ? "pointer-events-none" : ""}`}
      >
        {challenge.options.map((option, i) => {
          const isPickedWrong = result === "wrong" && selected === i;
          const isCorrect = result === "correct" && selected === i;
          const dimmed = result === "correct" && selected !== i;
          return (
            <button
              key={option}
              onClick={() => onSelect(i)}
              className={`rounded-xl border px-4 py-3.5 text-left font-mono text-sm font-medium transition ${
                isCorrect
                  ? "anim-pop border-success bg-success/12 text-success shadow-sm"
                  : isPickedWrong
                    ? "anim-shake border-destructive bg-destructive/10 text-destructive"
                    : dimmed
                      ? "border-border bg-card text-muted-foreground/50"
                      : "border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-ring hover:shadow-sm"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Hint */}
      {result === null && (
        <div className="mt-4">
          {hintUsed ? (
            <p className="rounded-xl border border-border bg-muted/60 px-4 py-3 text-sm italic text-muted-foreground">
              <Lightbulb className="mr-2 inline h-4 w-4 align-[-3px] text-stage-result" />
              {challenge.hint}
            </p>
          ) : (
            <button
              onClick={onHint}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition hover:bg-accent hover:text-foreground"
            >
              <Lightbulb className="h-4 w-4" />
              Need a hint? (answer then worth +50)
            </button>
          )}
        </div>
      )}

      {/* Feedback */}
      {result === "wrong" && (
        <div className="anim-fade-up mt-5 rounded-xl border border-destructive/30 bg-destructive/8 p-4">
          <p className="flex items-center gap-2 font-display text-sm font-semibold text-destructive">
            <XCircle className="h-4.5 w-4.5" />
            Not quite.
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
            {challenge.feedbackWrong}
          </p>
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            score: -25 · try another option
          </p>
        </div>
      )}

      {result === "correct" && (
        <div className="anim-fade-up mt-5 space-y-4">
          <div className="rounded-xl border border-success/30 bg-success/8 p-4">
            <p className="flex items-center gap-2 font-display text-sm font-semibold text-success">
              <CheckCircle2 className="h-4.5 w-4.5" />
              Correct
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
              {challenge.feedbackCorrect}
            </p>
            {challenge.effects.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {challenge.effects.map((flag) => (
                  <span
                    key={flag}
                    className="anim-pop rounded-md bg-success/15 px-2 py-1 font-mono text-xs text-success"
                  >
                    {flag} = true
                  </span>
                ))}
              </div>
            )}
          </div>

          {phaseComplete && (
            <div
              className={`rounded-xl border p-4 ${STAGE_SOFT[phase.id]} ${STAGE_BORDER[phase.id]}`}
            >
              <p
                className={`font-display text-sm font-bold tracking-wide ${STAGE_TEXT_CLASS(phase.id)}`}
              >
                PHASE COMPLETE — {phase.title} ✓
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{phase.summary}</p>
            </div>
          )}

          <button
            onClick={onContinue}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-display text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:translate-y-0.5 sm:w-auto"
          >
            {phaseComplete && nextPhaseTitle
              ? `Continue to ${nextPhaseTitle}`
              : phaseComplete
                ? "Go to Release Check"
                : "Continue"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}

function STAGE_TEXT_CLASS(id: string): string {
  switch (id) {
    case "routine":
      return "text-stage-routine";
    case "action":
      return "text-stage-action";
    case "history":
      return "text-stage-history";
    case "result":
      return "text-foreground";
    case "future":
      return "text-stage-future";
    default:
      return "text-foreground";
  }
}
