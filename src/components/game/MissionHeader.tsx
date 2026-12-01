import { Check, Terminal } from "lucide-react";
import { phases } from "@/game/content";
import { STAGE_BG, STAGE_ON_FILL } from "./stage";

interface Props {
  phaseIndex: number;
  score: number;
}

export function MissionHeader({ phaseIndex, score }: Props) {
  return (
    <header className="card-soft sticky top-0 z-10 mx-auto w-full max-w-6xl rounded-b-2xl border-t-0 px-5 py-4 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Terminal className="h-4.5 w-4.5" />
          </span>
          <div>
            <h1 className="font-display text-sm font-bold tracking-tight text-foreground sm:text-base">
              SOFTWARE RELEASE MISSION
            </h1>
            <p className="text-[11px] text-muted-foreground">
              v2.0 · international dev team · release preparation
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
          <span className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
            Score
          </span>
          <span className="font-mono text-base font-semibold tabular-nums text-foreground">
            {score}
          </span>
        </div>
      </div>

      <nav className="mt-4 flex items-center gap-1 overflow-x-auto" aria-label="Mission stages">
        {phases.map((p, i) => {
          const done = i < phaseIndex;
          const current = i === phaseIndex;
          return (
            <div key={p.id} className="flex min-w-0 flex-1 items-center gap-1">
              <span
                className={`flex min-w-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold tracking-wide transition ${
                  current
                    ? `${STAGE_BG[p.id]} ${STAGE_ON_FILL[p.id]} shadow-sm`
                    : done
                      ? `${STAGE_BG[p.id]} ${STAGE_ON_FILL[p.id]} opacity-60`
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {done ? (
                  <Check className="h-3 w-3 shrink-0" />
                ) : (
                  <span className="font-mono shrink-0">{i + 1}</span>
                )}
                <span className="truncate">{p.title}</span>
              </span>
              {i < phases.length - 1 && (
                <span
                  className={`h-px flex-1 min-w-3 ${done ? "bg-foreground/20" : "bg-border"}`}
                  aria-hidden
                />
              )}
            </div>
          );
        })}
      </nav>
    </header>
  );
}
