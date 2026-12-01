import { CheckCircle2, PartyPopper, RotateCcw, Trophy } from "lucide-react";
import { rankForScore } from "@/game/engine";

const SUMMARY = [
  "Bugs fixed",
  "Documentation updated",
  "Tests completed",
  "Release planned",
  "Deployment completed",
];

export function FinalScreen({ score, onRestart }: { score: number; onRestart: () => void }) {
  const rank = rankForScore(score);

  return (
    <div className="app-bg flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
        <div className="anim-pop mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg shadow-success/30">
          <CheckCircle2 className="h-8 w-8" />
        </div>

        <h1 className="anim-fade-up delay-1 mt-6 text-center font-display text-5xl font-bold tracking-tight text-foreground">
          VERSION 2.0
        </h1>
        <p className="anim-fade-up delay-2 mt-2 text-center font-display text-2xl font-semibold text-success">
          SUCCESSFULLY DEPLOYED
        </p>

        <div className="anim-fade-up delay-3 card-soft mt-10 rounded-2xl p-6">
          <h2 className="font-display text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Release summary
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {SUMMARY.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="anim-fade-up delay-4 card-soft mt-4 rounded-2xl p-6 text-center">
          <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Mission Score
          </p>
          <p className="mt-1 font-mono text-5xl font-bold tabular-nums text-foreground">{score}</p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground">
            <Trophy className="h-4 w-4" />
            {rank}
          </p>
        </div>

        <figure className="anim-fade-up delay-5 mt-10 text-center">
          <blockquote className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Your team shipped version 2.0.
          </blockquote>
          <figcaption className="mt-4 text-muted-foreground">
            You used technical English to document the routine, coordinate the work and confirm the
            release plan.
          </figcaption>
          <p className="mt-4 font-display text-lg font-semibold text-primary">
            The software is ready. Are you ready for the next release?
          </p>
        </figure>

        <div className="anim-fade-up delay-5 mt-10 flex justify-center">
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 font-display text-sm font-semibold text-foreground transition hover:bg-accent"
          >
            <RotateCcw className="h-4 w-4" />
            Restart mission
          </button>
        </div>
      </main>

      <footer className="flex items-center justify-center gap-2 pb-8 text-center text-xs text-muted-foreground">
        <PartyPopper className="h-3.5 w-3.5" />
        AV2 · Inglês Técnico · Gabriel Pinheiro da Silva Guerra
      </footer>
    </div>
  );
}
