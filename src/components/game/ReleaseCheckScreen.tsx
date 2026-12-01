import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import type { Flags } from "@/game/engine";

const PIPELINE = [
  { name: "PLAN", condition: "releasePlanned", key: "releasePlanned" as const },
  { name: "BUILD", condition: "developmentInProgress", key: "developmentInProgress" as const },
  { name: "TEST", condition: "testingCompleted", key: "testingCompleted" as const },
  {
    name: "RELEASE",
    condition: "bugsFixed && documentationUpdated",
    key: null,
  },
];

export function ReleaseCheckScreen({ flags, onDeploy }: { flags: Flags; onDeploy: () => void }) {
  const stepDone = (key: keyof Flags | null) =>
    key === null ? flags.bugsFixed && flags.documentationUpdated : flags[key];
  const approved =
    flags.bugsFixed && flags.documentationUpdated && flags.testingCompleted && flags.releasePlanned;

  return (
    <div className="app-bg flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-14">
        <p className="anim-fade-up text-xs font-bold tracking-widest text-muted-foreground uppercase">
          All phases completed · final verification
        </p>
        <h1 className="anim-fade-up delay-1 mt-2 font-display text-4xl font-bold tracking-tight text-foreground">
          RELEASE CHECK
        </h1>
        <p className="anim-fade-up delay-2 mt-3 max-w-2xl text-muted-foreground">
          The build pipeline verifies every condition before the deployment can start. This is the
          same logic the mission used all along — now written as code.
        </p>

        <pre className="anim-fade-up delay-2 card-soft mt-8 overflow-x-auto rounded-2xl p-5 font-mono text-[13px] leading-relaxed">
          {`if (
  bugsFixed &&
  documentationUpdated &&
  testingCompleted &&
  releasePlanned
) {
  deploy();
} else {
  showReleaseBlocked();
}`}
        </pre>

        <div className="mt-8 grid gap-3 sm:grid-cols-4">
          {PIPELINE.map((step, i) => {
            const done = stepDone(step.key);
            return (
              <div
                key={step.name}
                className={`anim-fade-up card-soft rounded-2xl p-4 delay-${i + 1}`}
              >
                <p className="font-display text-sm font-bold tracking-wide text-foreground">
                  {step.name}
                </p>
                <p className="mt-1 font-mono text-[11px] break-words text-muted-foreground">
                  {step.condition}
                </p>
                <p
                  className={`mt-3 flex items-center gap-1.5 text-xs font-semibold ${
                    done ? "text-success" : "text-destructive"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <ShieldAlert className="h-4 w-4" />
                  )}
                  {done ? "satisfied" : "missing"}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className={`anim-fade-up mt-8 rounded-2xl border p-5 ${
            approved ? "border-success/30 bg-success/8" : "border-destructive/30 bg-destructive/8"
          }`}
        >
          {approved ? (
            <>
              <p className="flex items-center gap-2 font-display text-lg font-bold text-success">
                <CheckCircle2 className="h-5 w-5" />
                RELEASE APPROVED
              </p>
              <p className="mt-1 text-sm text-foreground/85">
                All required conditions have been completed.
              </p>
            </>
          ) : (
            <>
              <p className="flex items-center gap-2 font-display text-lg font-bold text-destructive">
                <ShieldAlert className="h-5 w-5" />
                RELEASE BLOCKED
              </p>
              <p className="mt-1 text-sm text-foreground/85">Critical conditions are still open.</p>
            </>
          )}
        </div>

        {approved && (
          <button
            onClick={onDeploy}
            className="anim-fade-up delay-3 mt-6 inline-flex items-center gap-2.5 rounded-xl bg-primary px-8 py-4 font-display text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:translate-y-0.5"
          >
            Deploy Version 2.0
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        )}
      </main>
    </div>
  );
}
