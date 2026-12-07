// Gate: every locale prefix must have its own robots.txt Disallow for the
// parameterised contact deep links.
//
// Why: /contact/?product=<name> is rendered once per product per locale, and each
// variant serves the same contact page, so the query form is blocked at the source.
// The list in public/robots.txt was written while nine locales existed and hard-codes
// that count in a comment. When vi and th shipped, nobody added them: both locales
// emit 74 such links each, and Google was free to crawl ~148 duplicate URLs. A
// comment asking maintainers to "list all prefixes" is not a check, so this is.
//
// The prefix list is parsed from src/i18n/locales.ts rather than duplicated here, so
// adding a locale there is what makes this gate start demanding the robots entry.
import { readFileSync } from 'node:fs';

const LOCALES_FILE = 'src/i18n/locales.ts';
const ROBOTS_FILE = 'public/robots.txt';
const BLOCKED_SUFFIX = 'contact/?';

const locales = readFileSync(LOCALES_FILE, 'utf8');
const defaultLocale = locales.match(/DEFAULT_LOCALE[^=]*=\s*'([a-z-]+)'/)?.[1];
const supported = locales.match(/SUPPORTED_LOCALES[^=]*=\s*\[([^\]]*)\]/)?.[1];
if (!defaultLocale || !supported) {
  console.error(`robots-locales: cannot parse DEFAULT_LOCALE/SUPPORTED_LOCALES from ${LOCALES_FILE}`);
  process.exit(1);
}

const prefixes = [...supported.matchAll(/'([a-z-]+)'/g)]
  .map((m) => m[1])
  .filter((loc) => loc !== defaultLocale);

const robots = readFileSync(ROBOTS_FILE, 'utf8');
const blocked = new Set(
  [...robots.matchAll(/^Disallow:\s*\/(.*)$/gm)].map((m) => m[1].trim()),
);

const missing = [];
if (!blocked.has(BLOCKED_SUFFIX)) missing.push(`/${BLOCKED_SUFFIX}`);
for (const loc of prefixes) {
  if (!blocked.has(`${loc}/${BLOCKED_SUFFIX}`)) missing.push(`/${loc}/${BLOCKED_SUFFIX}`);
}

console.log(
  `robots-locales: default=${defaultLocale} prefixes=${prefixes.length} blocked_entries=${blocked.size}`,
);
if (missing.length) {
  console.error(`robots-locales: ${missing.length} locale(s) missing a Disallow in ${ROBOTS_FILE}`);
  for (const m of missing) console.error(`  add: Disallow: ${m}`);
  process.exit(1);
}
console.log('robots-locales: OK');
