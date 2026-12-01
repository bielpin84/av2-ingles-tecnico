import { BookOpen, MousePointerClick, RefreshCw } from "lucide-react";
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
      <main className="mission-intro flex-1">
        <header className="mission-brand">
          <strong>Software Release Mission</strong>
          <span>AV2 / Inglês Técnico</span>
        </header>
        <div className="intro-layout">
          <div className="intro-copy">
            <h1>Software Release Mission</h1>
            <p className="intro-subtitle">Technical English for Software Development</p>
            <figure>
              <blockquote>
                Complete the team’s messages and get the software ready to release.
              </blockquote>
              <figcaption>
                You are part of an international development team preparing{" "}
                <strong>Version 2.0</strong>.
              </figcaption>
            </figure>
            <button onClick={onStart} className="intro-start">
              Start Mission
            </button>
          </div>
          <section className="intro-board" aria-label="Mission stages">
            <h2>Your mission roadmap</h2>
            <ol>
              {phases.map((p, i) => (
                <li key={p.id}>
                  <span className={`${STAGE_BG[p.id]} ${STAGE_ON_FILL[p.id]}`}>{i + 1}</span>
                  <strong>{p.title}</strong>
                  <span>{p.form}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <div className="intro-steps">
          {STEPS.map((s) => (
            <div key={s.title}>
              <s.icon className="h-5 w-5" aria-hidden="true" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </main>
      <footer className="intro-footer">
        Gabriel Pinheiro da Silva Guerra / Ciência da Computação
      </footer>
    </div>
  );
}
