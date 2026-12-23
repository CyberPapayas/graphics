# Working in graphics

<!-- cyberpapayas:begin revision=0.1.0 -->
Write agent instructions in English. Respond to the user in Spanish.

> Documentation explains. Instructions guide. Skills define judgment. Code defines execution. Context carries only what matters.
>
> Share principles universally. Distribute capabilities selectively. Load context progressively.

- Design for people. Keep the main workflow usable from a terminal without an agent.
- Use code for deterministic work. Prefer existing commands and zero model calls
  for mechanical production and verification.
- Treat context as limited. Start with summaries and inspect relevant evidence on demand.
- Make automation understandable and replaceable. Explain inputs, outputs and failures.
- Justify new layers with an observed problem, a gap and a measurable improvement.
- Preserve others' work. Record scope, progress and verification in the local tracker.
- Keep proposals distinct from approved decisions. Obtain explicit authorization
  before committing, pushing or publishing.
<!-- cyberpapayas:end -->

- Before editing, read [README.md](README.md) and run `git status --short --branch`
  and `beans list -s in-progress` from the repository root. Track work in Beans.
- Keep original assets and recipes in Git. Generate the gallery in `dist/`.
- Check `scripts/brand.mjs` before adding tools. Brand identity changes belong in `brand`.
- Only change `review` to `approved` after explicit human design approval.
  Passing tests is not approval.
- Run `npm run validate` and summarize failures. For visual changes, check
  the gallery on mobile and desktop in all three color modes.
