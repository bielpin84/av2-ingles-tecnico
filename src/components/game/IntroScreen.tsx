import { ArrowRight, BookOpen, MousePointerClick, RefreshCw, Terminal } from "lucide-react";
import { phases } from "@/game/content";
import { STAGE_BG, STAGE_ON_FILL } from "./stage";

const STEPS = [
  {
    icon: BookOpen,
    title: "Read the situation",
    text: "Chat, docs, bug reports and status updates from an international dev team.",
  },
  {
    icon: MousePointerClick,
    title: "Complete the message",
    text: "Choose the answer that fits what the team needs to say.",
  },
  {
    icon: RefreshCw,
    title: "Watch the project change",
    text: "Use correct answers to complete each stage and prepare the release.",
  },
];

export function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="app-bg flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-16">
        <div className="anim-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          <Terminal className="h-3.5 w-3.5" />
          AV2 · Inglês Técnico
        </div>

        <h1 className="anim-fade-up delay-1 mt-6 text-center font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
          SOFTWARE RELEASE
          <span className="block text-primary">MISSION</span>
        </h1>

        <p className="anim-fade-up delay-2 mt-4 text-center text-lg text-muted-foreground">
          Technical English for Software Development
        </p>

        <figure className="anim-fade-up delay-3 card-soft mt-8 rounded-2xl px-6 py-5 text-center">
          <blockquote className="font-display text-xl font-medium text-foreground sm:text-2xl">
            Complete the team’s messages and get the software ready to release.
          </blockquote>
          <figcaption className="mt-2 text-sm text-muted-foreground">
            You are part of an international development team preparing <strong>Version 2.0</strong>
            .
          </figcaption>
        </figure>

        <div className="anim-fade-up delay-4 mt-8 flex flex-wrap items-center justify-center gap-2">
          {phases.map((p, i) => (
            <div key={p.id} className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide ${STAGE_BG[p.id]} ${STAGE_ON_FILL[p.id]}`}
              >
                <span className="font-mono">{i + 1}</span>
                {p.title}
              </span>
              {i < phases.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              )}
            </div>
          ))}
        </div>

        <div className="anim-fade-up delay-5 mt-10 grid w-full gap-4 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.title} className="card-soft rounded-2xl p-5">
              <s.icon className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-display text-sm font-semibold text-foreground">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          className="anim-fade-up delay-5 mt-10 inline-flex items-center gap-2.5 rounded-xl bg-primary px-8 py-4 font-display text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:translate-y-0.5 hover:shadow-md"
        >
          Start Mission
          <ArrowRight className="h-4.5 w-4.5" />
        </button>
      </main>

      <footer className="pb-8 text-center text-xs text-muted-foreground">
        Gabriel Pinheiro da Silva Guerra · Ciência da Computação
      </footer>
    </div>
  );
}
