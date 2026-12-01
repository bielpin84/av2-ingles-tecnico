# Project instructions

- Avoid rewriting published Git history with force pushes, rebases, amended commits, or squashes.
- Software Release Mission is client-only by design (classroom demo): no backend, no auth, state in memory via useReducer in `src/routes/index.tsx`; all game content lives in `src/game/content.ts` and logic in `src/game/engine.ts`. Why: the spec forbids backend/login and requires editable question data without UI changes.
