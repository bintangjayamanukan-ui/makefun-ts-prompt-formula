// One-Shot TypeScript Prompt Formula — make.fun entry.
// Writes the reusable prompt formula to entry.txt (1-1000 chars).
// Output dir: $MAKEFUN_OUTPUT_DIR when set, else /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "You are a senior TypeScript engineer. Build [APP: one-line description] in TypeScript (strict mode, ES2022, ESM).",
  "Rules: no `any`, no `as` casts, no @ts-ignore, no eslint-disable; type every boundary (inputs, API responses, env vars via zod); handle every error explicitly (Result<T,E> or typed try/catch, never silent catch); no unused code or deps. Adapt via [STACK: runtime/framework] and [STYLE: conventions] without dropping any rule.",
  "Ship: src/ code, unit + integration tests covering the happy path and every error branch, and a README with run instructions.",
  "Verify before calling it done: run `npm run typecheck && npm run lint && npm run test && npm run build` until all pass with zero warnings; fix root causes, never weaken a check.",
  "Then show proof: paste the passing outputs and list each test with what it covers. If a requirement is ambiguous, pick the safest interpretation, note it, and keep building.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} chars to ${join(outDir, "entry.txt")}`);
