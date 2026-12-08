import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Build [APP]: [FEATURES]. Act as a senior TypeScript engineer shipping production code. Non-negotiable: strict mode on; no \`any\`, no \`as unknown\`, no \`@ts-ignore\`/\`@ts-expect-error\`; every function fully typed; every error handled explicitly with Result types — never throw uncaught, never swallow errors; no dead code, no placeholder stubs. Deliver source, unit tests for every public function (happy, edge, and error paths), and README run instructions. Before calling it done: run \`tsc --noEmit\`, \`eslint .\`, and \`npm test\` until all pass with zero warnings — fix the cause, never silence the check. Then prove it: paste the passing test output, the clean build log, and a 3-step manual smoke test. If a requirement is ambiguous, pick the safest typed option and note it in one line. Variants: [STRICT] = the rules above, tests for every function; [FAST] = same rules, tests only for the public API.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, ENTRY, "utf8");
