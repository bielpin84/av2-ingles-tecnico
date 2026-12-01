import { CheckCircle2, CircleDashed, Lock, ScrollText } from "lucide-react";
import { FLAG_LABELS, type FlagKey } from "@/game/content";
import type { Flags, LogEntry } from "@/game/engine";

const FLAG_ORDER: (FlagKey | "deploymentReady" | "deployed")[] = [
  "projectStarted",
  "developmentInProgress",
  "bugsFound",
  "bugsFixed",
  "documentationUpdated",
  "testingCompleted",
  "releasePlanned",
  "deploymentReady",
  "deployed",
];

interface Props {
  flags: Flags;
  log: LogEntry[];
}

export function StatusPanel({ flags, log }: Props) {
  return (
    <aside className="space-y-4">
      <section className="card-soft anim-fade-up delay-1 rounded-2xl p-5">
        <h2 className="flex items-center gap-2 font-display text-xs font-bold tracking-widest text-muted-foreground uppercase">
          Project Status
        </h2>
        <ul className="mt-3 space-y-2.5">
          {FLAG_ORDER.map((flag) => {
            const done = flags[flag];
            const locked = flag === "deploymentReady" || flag === "deployed";
            return (
              <li key={flag} className="flex items-center justify-between gap-3">
                <span
                  className={`text-sm ${done ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {FLAG_LABELS[flag]}
                </span>
                {done ? (
                  <CheckCircle2 className="anim-pop h-4.5 w-4.5 shrink-0 text-success" />
                ) : locked ? (
                  <Lock className="h-4 w-4 shrink-0 text-muted-foreground/40" />
                ) : (
                  <CircleDashed className="h-4 w-4 shrink-0 text-muted-foreground/40" />
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card-soft anim-fade-up delay-2 rounded-2xl p-5">
        <h2 className="flex items-center gap-2 font-display text-xs font-bold tracking-widest text-muted-foreground uppercase">
          <ScrollText className="h-3.5 w-3.5" />
          Dev Log
        </h2>
        <ul className="mt-3 max-h-72 space-y-1.5 overflow-hidden font-mono text-[11px] leading-relaxed">
          {log.slice(0, 12).map((entry) => (
            <li
              key={entry.id}
              className={
                entry.kind === "flag"
                  ? "text-success"
                  : entry.kind === "error"
                    ? "text-destructive"
                    : "text-muted-foreground"
              }
            >
              <span className="mr-1.5 text-muted-foreground/50">›</span>
              {entry.text}
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
