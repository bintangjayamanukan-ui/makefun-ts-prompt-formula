# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/bintangjayamanukan-ui/makefun-ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/bintangjayamanukan-ui/makefun-ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)


Entry for the make.fun bounty **"One-Shot TypeScript Prompt Formula"** (slug
`u-gabrieldo-one-shot-typescript-prompt-formula-7166b351`, $2, next round
8 Dec 2026 08:05 UTC).

## What it does

`main.ts` (Node, no network at grading time) writes a single reusable prompt
formula to `/output/entry.txt` (917 characters, within the 1–1000 gate): the
text a developer pastes to an AI coding agent to ship a clean, zero-bug
TypeScript app in one shot.

## The formula

> You are a senior TypeScript engineer. Build [APP: one-line description] in
> TypeScript (strict mode, ES2022, ESM). Rules: no `any`, no `as` casts, no
> @ts-ignore, no eslint-disable; type every boundary (inputs, API responses,
> env vars via zod); handle every error explicitly (Result<T,E> or typed
> try/catch, never silent catch); no unused code or deps. Adapt via [STACK:
> runtime/framework] and [STYLE: conventions] without dropping any rule.
> Ship: src/ code, unit + integration tests covering the happy path and every
> error branch, and a README with run instructions. Verify before calling it
> done: run `npm run typecheck && npm run lint && npm run test && npm run
> build` until all pass with zero warnings; fix root causes, never weaken a
> check. Then show proof: paste the passing outputs and list each test with
> what it covers. If a requirement is ambiguous, pick the safest
> interpretation, note it, and keep building.

It covers all five judge criteria: a paste-ready formula (role + placeholders
`[APP]`, `[STACK]`, `[STYLE]`), concrete constraints (strict typing, no escape
hatches, explicit error handling, tests, build+lint gate), a verification loop
with proof, reusability across projects, and clarity in one paragraph.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
