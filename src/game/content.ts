/**
 * Game content — Software Release Mission
 *
 * AV2 questions, hints, feedback and project-state effects.
 */

export type SourceKind =
  "documentation" | "chat" | "meeting" | "bug-report" | "status" | "planning";

export type FlagKey =
  | "projectStarted"
  | "developmentInProgress"
  | "bugsFound"
  | "bugsFixed"
  | "documentationUpdated"
  | "testingCompleted"
  | "releasePlanned";

export interface Challenge {
  id: string;
  source: SourceKind;
  sourceLabel: string;
  speaker?: string;
  /** Sentence with the blank marked as ______ */
  text: string;
  options: string[];
  correct: number;
  hint: string;
  fullSentence: string;
  feedbackCorrect: string;
  feedbackWrong: string;
  /** Project flags unlocked when answered correctly */
  effects: FlagKey[];
}

export interface Phase {
  id: "routine" | "action" | "history" | "result" | "future";
  title: string;
  form: string;
  tagline: string;
  summary: string;
  challenges: Challenge[];
}

export const PHASE_ORDER = ["routine", "action", "history", "result", "future"] as const;

export const FLAG_LABELS: Record<FlagKey | "deploymentReady" | "deployed", string> = {
  projectStarted: "Routine documented",
  developmentInProgress: "Development in progress",
  bugsFound: "Bugs found",
  bugsFixed: "Bugs fixed",
  documentationUpdated: "Documentation updated",
  testingCompleted: "Testing completed",
  releasePlanned: "Release planned",
  deploymentReady: "Deployment ready",
  deployed: "Deployed",
};

export const SOURCE_META: Record<SourceKind, { icon: string; label: string }> = {
  documentation: { icon: "file", label: "Documentation" },
  chat: { icon: "chat", label: "Team Chat" },
  meeting: { icon: "users", label: "Meeting" },
  "bug-report": { icon: "bug", label: "Bug Report" },
  status: { icon: "activity", label: "Status Report" },
  planning: { icon: "calendar", label: "Planning" },
};

export const phases: Phase[] = [
  {
    id: "routine",
    title: "ROUTINE",
    form: "Adverbs",
    tagline: "The team's routine",
    summary:
      "Adverbs of frequency tell the team how often something happens. Always means every time.",
    challenges: [
      {
        id: "routine-1",
        source: "documentation",
        sourceLabel: "Release Calendar",
        text: "The calendar shows an update every Friday without exception. We ______ release an update on Fridays.",
        options: ["rarely", "never", "always", "occasionally"],
        correct: 2,
        hint: "Which adverb means every single time?",
        fullSentence:
          "The calendar shows an update every Friday without exception. We always release an update on Fridays.",
        feedbackCorrect:
          "Always shows that the Friday release happens every week. The routine is now documented.",
        feedbackWrong: "Check the calendar. Pick the adverb that matches a release every week.",
        effects: ["projectStarted"],
      },
    ],
  },
  {
    id: "action",
    title: "ACTION",
    form: "Imperatives and greetings",
    tagline: "Work in progress",
    summary:
      "Use the imperative for direct instructions. Choose a greeting that fits the time and the conversation.",
    challenges: [
      {
        id: "action-1",
        source: "documentation",
        sourceLabel: "Integration Checklist",
        text: "______ the payment changes into the version 2.0 branch.",
        options: ["Merges", "Merge", "Merged", "Merging"],
        correct: 1,
        hint: "A checklist instruction can start directly with the base form of the verb.",
        fullSentence: "Merge the payment changes into the version 2.0 branch.",
        feedbackCorrect:
          "Merge is an imperative. The instruction starts the integration of the payment changes.",
        feedbackWrong:
          "This checklist gives a direct instruction. Look for the base form of the verb.",
        effects: ["developmentInProgress"],
      },
      {
        id: "action-2",
        source: "chat",
        sourceLabel: "QA Team Chat",
        text: "Maria greets the QA team as the 9 a.m. check-in begins. Greet her back. “______”",
        options: [
          "Good morning, Maria!",
          "Good evening, Maria!",
          "See you later, Maria!",
          "Good night, Maria!",
        ],
        correct: 0,
        hint: "The check-in has just started, and it is still morning.",
        fullSentence:
          "Maria greets the QA team as the 9 a.m. check-in begins. Greet her back. “Good morning, Maria!”",
        feedbackCorrect:
          "Good morning is a polite way to return Maria’s greeting at the start of the check-in.",
        feedbackWrong: "Choose a greeting for the start of a morning conversation.",
        effects: [],
      },
    ],
  },
  {
    id: "history",
    title: "HISTORY",
    form: "Personal, reflexive and reciprocal pronouns",
    tagline: "What happened before",
    summary:
      "Personal pronouns can refer back to things already named. Reflexive pronouns refer back to the subject. Reciprocal pronouns show an exchange.",
    challenges: [
      {
        id: "history-1",
        source: "bug-report",
        sourceLabel: "Bug Report",
        text: "Two payment bugs turned up during QA. We fixed ______ before the next build.",
        options: ["it", "they", "their", "them"],
        correct: 3,
        hint: "The pronoun is the object of fixed and refers to both bugs.",
        fullSentence: "Two payment bugs turned up during QA. We fixed them before the next build.",
        feedbackCorrect:
          "Them is the object pronoun for the two payment bugs. The report confirms both fixes.",
        feedbackWrong: "Look for a plural object pronoun to put after fixed.",
        effects: ["bugsFound", "bugsFixed"],
      },
      {
        id: "history-2",
        source: "chat",
        sourceLabel: "Code Review Chat",
        speaker: "Daniel · DevOps",
        text: "Maria commented on my patch, and I commented on hers. We left feedback for ______.",
        options: ["ourselves", "each other", "myself", "herself"],
        correct: 1,
        hint: "Both people gave feedback to the other person.",
        fullSentence:
          "Maria commented on my patch, and I commented on hers. We left feedback for each other.",
        feedbackCorrect:
          "Each other shows the feedback went both ways. Ourselves would point back to the people who wrote it.",
        feedbackWrong: "Follow who received each comment. Which option shows a two-way exchange?",
        effects: [],
      },
    ],
  },
  {
    id: "result",
    title: "RESULT",
    form: "Present perfect, possessives and demonstratives",
    tagline: "Results that matter now",
    summary:
      "Report a finished result or an ongoing activity, identify who owns a document, and point out specific logs.",
    challenges: [
      {
        id: "result-1",
        source: "status",
        sourceLabel: "Project Dashboard",
        text: "Every test passed, and QA signed off. Confirm the test run is complete. “The QA team ______.”",
        options: [
          "has been running the tests",
          "is about to run the tests",
          "still needs to run the tests",
          "has run all the tests",
        ],
        correct: 3,
        hint: "Choose the update that explicitly confirms the team ran every test.",
        fullSentence:
          "Every test passed, and QA signed off. Confirm the test run is complete. “The QA team has run all the tests.”",
        feedbackCorrect:
          "Has run all the tests uses the present perfect to confirm completion. The present perfect continuous, has been running the tests, emphasizes the activity.",
        feedbackWrong:
          "QA signed off on the entire test run. Look for the update that confirms that result.",
        effects: ["testingCompleted"],
      },
      {
        id: "result-2",
        source: "documentation",
        sourceLabel: "API Documentation",
        text: "The API guide is up to date. Our team owns it. The guide is ______.",
        options: ["our", "us", "ours", "we"],
        correct: 2,
        hint: "Which possessive can stand on its own after is?",
        fullSentence: "The API guide is up to date. Our team owns it. The guide is ours.",
        feedbackCorrect: "Ours can stand on its own. Our comes before a noun, as in our guide.",
        feedbackWrong:
          "The blank ends the sentence. Choose the possessive pronoun that can stand by itself.",
        effects: ["documentationUpdated"],
      },
      {
        id: "result-3",
        source: "status",
        sourceLabel: "Test Dashboard",
        text: "Two new logs are open here. The archived logs are on the other screen. ______ are the new logs.",
        options: ["These", "That", "Those", "This"],
        correct: 0,
        hint: "The two new logs are right here on this screen.",
        fullSentence:
          "Two new logs are open here. The archived logs are on the other screen. These are the new logs.",
        feedbackCorrect:
          "Use “these” for multiple things nearby. “Those” would point to the logs farther away.",
        feedbackWrong: "Look for a demonstrative that points to multiple logs nearby.",
        effects: [],
      },
    ],
  },
  {
    id: "future",
    title: "FUTURE",
    form: "Modals, numbers, linking words and prepositions",
    tagline: "Decisions and plans",
    summary:
      "A release plan states what is required, puts steps in order, explains decisions and gives an exact time.",
    challenges: [
      {
        id: "future-1",
        source: "planning",
        sourceLabel: "Release Planning",
        text: "The release is set for Friday. QA approval is mandatory. We ______ get that approval before deploying.",
        options: ["should", "might", "must", "can"],
        correct: 2,
        hint: "Pick the modal that makes QA approval a requirement.",
        fullSentence:
          "The release is set for Friday. QA approval is mandatory. We must get that approval before deploying.",
        feedbackCorrect:
          "Must expresses an obligation. The Friday release plan requires QA approval.",
        feedbackWrong:
          "The policy makes approval mandatory. Look for the modal that expresses an obligation.",
        effects: ["releasePlanned"],
      },
      {
        id: "future-2",
        source: "planning",
        sourceLabel: "Deployment Checklist",
        text: "There are three steps. Back up the database, deploy the build, then check the logs. Deploying the build is the ______ step.",
        options: ["third", "three", "first", "second"],
        correct: 3,
        hint: "Count where deployment comes in the list, starting with the backup.",
        fullSentence:
          "There are three steps. Back up the database, deploy the build, then check the logs. Deploying the build is the second step.",
        feedbackCorrect:
          "Second is an ordinal number. It gives the position of the deploy step. Three tells you how many steps there are.",
        feedbackWrong: "An ordinal gives the position. Deployment comes right after the backup.",
        effects: [],
      },
      {
        id: "future-3",
        source: "meeting",
        sourceLabel: "Release Planning Meeting",
        text: "The team agrees to delay the release if a payment bug returns. Explain why. “We will postpone the release ______ customers need to be able to pay.”",
        options: ["because", "although", "so", "unless"],
        correct: 0,
        hint: "The second part of the sentence gives the reason for the delay.",
        fullSentence:
          "The team agrees to delay the release if a payment bug returns. Explain why. “We will postpone the release because customers need to be able to pay.”",
        feedbackCorrect: "Because introduces the reason for delaying the release.",
        feedbackWrong: "Look for the linking word that introduces a reason.",
        effects: [],
      },
      {
        id: "future-4",
        source: "planning",
        sourceLabel: "Deployment Notice",
        text: "Friday’s go-live time is 22:00. The release goes live ______ 22:00 on Friday.",
        options: ["on", "at", "in", "by"],
        correct: 1,
        hint: "Choose the preposition for an exact clock time.",
        fullSentence: "Friday’s go-live time is 22:00. The release goes live at 22:00 on Friday.",
        feedbackCorrect:
          "Use at for an exact time and on for a day. The release goes live at 22:00 on Friday.",
        feedbackWrong: "The notice gives the exact start time. By would allow an earlier start.",
        effects: [],
      },
    ],
  },
];

export const TOTAL_CHALLENGES = phases.reduce((n, p) => n + p.challenges.length, 0);
