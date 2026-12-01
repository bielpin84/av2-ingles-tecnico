import { useEffect, useState } from "react";
import { CheckCircle2, Radar } from "lucide-react";

const STEPS = ["PLAN", "BUILD", "TEST", "RELEASE", "MONITOR"];

export function DeploymentScreen({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= STEPS.length) {
      const t = setTimeout(onDone, 900);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 700);
    return () => clearTimeout(t);
  }, [step, onDone]);

  const progress = Math.min(100, Math.round((step / STEPS.length) * 100));

  return (
    <div className="app-bg flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-16">
        <div className="flex items-center gap-3">
          <Radar className="anim-blink h-5 w-5 text-primary" />
          <p className="font-mono text-sm text-muted-foreground">
            deploying version 2.0<span className="anim-blink">_</span>
          </p>
        </div>

        <h1 className="anim-fade-up mt-4 font-display text-4xl font-bold tracking-tight text-foreground">
          DEPLOYMENT IN PROGRESS
        </h1>

        <div className="card-soft mt-8 rounded-2xl p-6">
          <ul className="space-y-3">
            {STEPS.map((name, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <li
                  key={name}
                  className={`flex items-center gap-3 font-display text-sm font-semibold tracking-wide transition ${
                    done ? "text-success" : active ? "text-foreground" : "text-muted-foreground/50"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="anim-pop h-4.5 w-4.5" />
                  ) : (
                    <span
                      className={`h-2 w-2 rounded-full ${active ? "anim-blink bg-primary" : "bg-muted-foreground/30"}`}
                    />
                  )}
                  {name}
                  {active && (
                    <span className="font-mono text-xs font-normal text-muted-foreground">
                      running…
                    </span>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-transform duration-700 ease-out"
              style={{ transform: `scaleX(${progress / 100})`, transformOrigin: "left" }}
            />
          </div>
          <p className="mt-2 text-right font-mono text-xs text-muted-foreground">{progress}%</p>
        </div>
      </main>
    </div>
  );
}
