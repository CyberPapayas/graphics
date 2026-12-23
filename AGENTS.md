# Working in graphics

Write agent instructions in English. Respond to the user in Spanish.
Before editing, read `README.md` and run `git status --short --branch` and
`beans list -s in-progress`. Use Beans to record the scope and verification
results. Work from the repository root and preserve other contributors' changes.

- Keep original assets and recipes in Git. Generate the gallery in `dist/`.
- Check `scripts/brand.mjs` and existing commands before adding tools.
  Automate repetitive work without model calls. Summarize failures.
- Only change `review` to `approved` after explicit human design approval.
  Passing tests is not approval. Brand identity changes belong in `brand`.
- Run `npm run validate`. For visual changes, check the gallery on mobile and
  desktop in all three color modes. Get explicit authorization before committing,
  pushing, or publishing.
