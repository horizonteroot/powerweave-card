// Fails when a file in dist/ is over its size budget (minified + gzip), when a lazy
// chunk imports the entry file (which would load the card twice) or when the output
// contains CSS that is too heavy or too new for Chrome 90 and Safari 14.
import { readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const ENTRY = 'powerweave-card.js';
const BUDGET = { core: 30 * 1024, chunk: 20 * 1024 };
const BANNED = [
  [/filter:\s*[a-z-]+\(/, 'a CSS filter'],
  [/backdrop-filter/, 'backdrop-filter'],
  [/blur\(/, 'blur()'],
  [/<filter/, 'an SVG filter'],
  [/oklch\(|oklab\(/, 'oklch()'],
  [/color-mix\(/, 'color-mix()'],
  [/:has\(/, ':has()'],
  [/@font-face|@import/, 'a web font or CSS import'],
];
const dist = new URL('../dist/', import.meta.url);

let failed = false;
const files = readdirSync(dist).sort();
if (!files.includes(ENTRY)) {
  console.error(`dist/${ENTRY} is missing: run "pnpm build" first`);
  process.exit(1);
}
for (const name of files) {
  const source = readFileSync(new URL(name, dist));
  const size = gzipSync(source, { level: 9 }).length;
  const core = name === ENTRY;
  const budget = core ? BUDGET.core : BUDGET.chunk;
  const problems = [];
  if (!name.endsWith('.js')) problems.push('unexpected file');
  if (size > budget) problems.push('over budget');
  if (!core && source.includes(ENTRY)) problems.push('imports the entry file');
  if (!core && /^import\b|[;}]import\s*[{*\w"']/m.test(source.toString()))
    problems.push('has a static import');
  if (source.includes('sourceMappingURL')) problems.push('contains a source map link');
  for (const [pattern, what] of BANNED)
    if (pattern.test(source.toString())) problems.push('uses ' + what);
  failed ||= problems.length > 0;
  console.log(
    `${problems.length ? 'FAIL' : 'ok  '} ${name.padEnd(44)} ${(size / 1024).toFixed(2).padStart(6)} KB gzip` +
      ` / ${budget / 1024} KB ${core ? '(core)' : '(lazy chunk)'}` +
      (problems.length ? `  <- ${problems.join(', ')}` : ''),
  );
}
process.exit(failed ? 1 : 0);
