// Checks messages/<locale>.json: the same keys in every locale (the default locale's file is the
// schema), no empty strings, no orders in the copy, and one digit system per Arabic file.
// Exit 1 on an error; placeholders like "[headline]" are reported as warnings until replaced.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'messages';
const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
const localesSrc = readFileSync('src/i18n/locales.ts', 'utf8');
const def = /defaultLocale: Locale = '([a-z-]+)'/.exec(localesSrc)?.[1] ?? files[0].replace('.json', '');

const flatten = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? flatten(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]],
  );

const data = Object.fromEntries(
  files.map((f) => [f.replace('.json', ''), new Map(flatten(JSON.parse(readFileSync(join(dir, f), 'utf8'))))]),
);

const errors = [];
const warnings = [];
const schema = data[def];
if (!schema) {
  console.error(`messages/${def}.json (the default locale) is missing`);
  process.exit(1);
}

// Orders and "must": the warm host says what happens and what is safe (owner's rule, 2026-11-23).
const ORDERS = {
  ar: /(^|[\s،.؟!])(لازم|يجب|يتوجب|عليك أن|عليك ان|إلزامي)(?=$|[\s،.؟!])/u,
  en: /\b(you must|must be|you need to|you have to|don't miss|do not miss)\b/i,
};

for (const [locale, map] of Object.entries(data)) {
  for (const key of schema.keys()) if (!map.has(key)) errors.push(`${locale}: missing key ${key}`);
  for (const key of map.keys()) if (!schema.has(key)) errors.push(`${locale}: extra key ${key} (not in ${def}.json)`);
  let latin = 0;
  let indic = 0;
  for (const [key, value] of map) {
    if (typeof value !== 'string') continue;
    if (value.trim() === '') errors.push(`${locale}: ${key} is empty`);
    if (/^\[.*\]$/s.test(value.trim()) || /\[[^\]]{3,}\]/.test(value)) warnings.push(`${locale}: ${key} is still a placeholder: ${value}`);
    const order = ORDERS[locale]?.exec(value);
    if (order) errors.push(`${locale}: ${key} gives an order ("${order[0].trim()}"): ${value}`);
    if (/[0-9]/.test(value)) latin++;
    if (/[٠-٩۰-۹]/.test(value)) indic++;
  }
  if (latin && indic) warnings.push(`${locale}: both Latin and Arabic-Indic digits are used; pick one`);
}

for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(`messages: ${files.length} locales, ${schema.size} keys, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
