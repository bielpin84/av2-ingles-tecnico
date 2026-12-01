import { createFileRoute } from "@tanstack/react-router";
import { useReducer } from "react";
import { ChallengeCard } from "@/components/game/ChallengeCard";
import { DeploymentScreen } from "@/components/game/DeploymentScreen";
import { FinalScreen } from "@/components/game/FinalScreen";
import { IntroScreen } from "@/components/game/IntroScreen";
import { MissionHeader } from "@/components/game/MissionHeader";
import { ReleaseCheckScreen } from "@/components/game/ReleaseCheckScreen";
import { StatusPanel } from "@/components/game/StatusPanel";
import { phases } from "@/game/content";
import { gameReducer, initialState } from "@/game/engine";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Software Release Mission | Inglês Técnico AV2",
      },
      {
        name: "description",
        content:
          "Use technical English to complete team messages, update the project and deploy version 2.0. Inglês Técnico · AV2.",
      },
      { property: "og:title", content: "Software Release Mission" },
      {
        property: "og:description",
        content:
          "Read team messages, choose the English that fits and deploy version 2.0. Inglês Técnico · AV2.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GamePage,
});

function GamePage() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  if (state.screen === "intro") {
    return <IntroScreen onStart={() => dispatch({ type: "start" })} />;
  }

  if (state.screen === "release-check") {
    return <ReleaseCheckScreen flags={state.flags} onDeploy={() => dispatch({ type: "deploy" })} />;
  }

  if (state.screen === "deployment") {
    return <DeploymentScreen onDone={() => dispatch({ type: "deployed" })} />;
  }

  if (state.screen === "final") {
    return <FinalScreen score={state.score} onRestart={() => dispatch({ type: "restart" })} />;
  }

  const phase = phases[state.phaseIndex]!;
  const challenge = phase.challenges[state.challengeIndex]!;
  const nextPhase = state.phaseIndex < phases.length - 1 ? phases[state.phaseIndex + 1] : null;

  return (
    <div className="app-bg min-h-screen">
      <MissionHeader phaseIndex={state.phaseIndex} score={state.score} />

      <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_320px]">
        <ChallengeCard
          key={challenge.id}
          phase={phase}
          challenge={challenge}
          challengeNumber={state.challengeIndex + 1}
          challengeCount={phase.challenges.length}
          selected={state.selected}
          result={state.result}
          hintUsed={state.hintUsed}
          phaseComplete={state.phaseComplete}
          nextPhaseTitle={nextPhase ? nextPhase.title : null}
          onSelect={(index) => dispatch({ type: "select", index })}
          onHint={() => dispatch({ type: "hint" })}
          onContinue={() => dispatch({ type: "continue" })}
        />
        <StatusPanel flags={state.flags} log={state.log} />
      </main>
    </div>
  );
}
