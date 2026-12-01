<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Software Release Mission is client-only by design (classroom demo): no backend, no auth, state in memory via useReducer in `src/routes/index.tsx`; all game content lives in `src/game/content.ts` and logic in `src/game/engine.ts`. Why: the spec forbids backend/login and requires editable question data without UI changes.
