/**
 * Game engine — Software Release Mission
 *
 * Real logic (not just visual): answers change project state, the release is
 * only possible when every required condition is satisfied.
 */

import { phases, TOTAL_CHALLENGES, type FlagKey } from "./content";

export type Screen = "intro" | "play" | "release-check" | "deployment" | "final";

export type Flags = Record<FlagKey | "deploymentReady" | "deployed", boolean>;

export interface LogEntry {
  id: number;
  kind: "flag" | "info" | "error";
  text: string;
}

export interface GameState {
  screen: Screen;
  phaseIndex: number;
  challengeIndex: number;
  score: number;
  hintUsed: boolean;
  selected: number | null;
  result: "correct" | "wrong" | null;
  phaseComplete: boolean;
  flags: Flags;
  log: LogEntry[];
}

export const initialState: GameState = {
  screen: "intro",
  phaseIndex: 0,
  challengeIndex: 0,
  score: 0,
  hintUsed: false,
  selected: null,
  result: null,
  phaseComplete: false,
  flags: {
    projectStarted: false,
    developmentInProgress: false,
    bugsFound: false,
    bugsFixed: false,
    documentationUpdated: false,
    testingCompleted: false,
    releasePlanned: false,
    deploymentReady: false,
    deployed: false,
  },
  log: [{ id: 0, kind: "info", text: "mission initialized — awaiting input" }],
};

/** Release condition: all required flags must be satisfied. */
export function releaseCheck(flags: Flags): boolean {
  return (
    flags.bugsFixed &&
    flags.documentationUpdated &&
    flags.testingCompleted &&
    flags.releasePlanned
  );
}

function recomputeDeploymentReady(flags: Flags): void {
  flags.deploymentReady = releaseCheck(flags);
}

export type GameAction =
  | { type: "start" }
  | { type: "select"; index: number }
  | { type: "hint" }
  | { type: "continue" }
  | { type: "deploy" }
  | { type: "deployed" }
  | { type: "restart" };

let logSeq = 1;

function prependLog(state: GameState, kind: LogEntry["kind"], text: string): LogEntry[] {
  return [{ id: logSeq++, kind, text }, ...state.log].slice(0, 40);
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "start":
      return { ...state, screen: "play" };

    case "select": {
      if (state.result === "correct") return state;
      const phase = phases[state.phaseIndex]!;
      const challenge = phase.challenges[state.challengeIndex]!;

      if (action.index === challenge.correct) {
        const gained = state.hintUsed ? 50 : 100;
        const flags = { ...state.flags };
        let log: LogEntry[] = state.log;

        for (const key of challenge.effects) {
          if (!flags[key]) {
            flags[key] = true;
            log = [{ id: logSeq++, kind: "flag" as const, text: `${key} = true` }, ...log];
          }
        }
        recomputeDeploymentReady(flags);

        const isLastChallenge = state.challengeIndex === phase.challenges.length - 1;
        log = [
          { id: logSeq++, kind: "info" as const, text: `✓ ${challenge.id} resolved (+${gained})` },
          ...log,
        ].slice(0, 40);

        return {
          ...state,
          selected: action.index,
          result: "correct",
          score: state.score + gained,
          flags,
          log,
          phaseComplete: isLastChallenge,
        };
      }

      return {
        ...state,
        selected: action.index,
        result: "wrong",
        score: Math.max(0, state.score - 25),
        log: prependLog(state, "error", "✕ attempt rejected (-25)"),
      };
    }

    case "hint":
      return state.hintUsed ? state : { ...state, hintUsed: true };

    case "continue": {
      if (state.phaseComplete) {
        const isLastPhase = state.phaseIndex === phases.length - 1;
        if (isLastPhase) {
          return { ...state, screen: "release-check" };
        }
        const nextPhase = phases[state.phaseIndex + 1]!;
        return {
          ...state,
          phaseIndex: state.phaseIndex + 1,
          challengeIndex: 0,
          phaseComplete: false,
          selected: null,
          result: null,
          hintUsed: false,
          log: prependLog(state, "info", `→ phase started: ${nextPhase.title.toLowerCase()}`),
        };
      }
      return {
        ...state,
        challengeIndex: state.challengeIndex + 1,
        selected: null,
        result: null,
        hintUsed: false,
        log: prependLog(state, "info", "→ next challenge loaded"),
      };
    }

    case "deploy":
      return { ...state, screen: "deployment" };

    case "deployed":
      return {
        ...state,
        screen: "final",
        flags: { ...state.flags, deploymentReady: true, deployed: true },
        log: prependLog(state, "info", "VERSION 2.0 deployed — monitoring active"),
      };

    case "restart": {
      logSeq = 1;
      return {
        ...initialState,
        log: [{ id: 0, kind: "info", text: "mission reset — new attempt" }],
      };
    }

    default:
      return state;
  }
}

export function rankForScore(score: number): string {
  const max = TOTAL_CHALLENGES * 100;
  if (score >= max * 0.9) return "Release Engineer";
  if (score >= max * 0.6) return "Software Engineer";
  return "Junior Developer";
}
