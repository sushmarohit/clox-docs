#!/usr/bin/env node
/**
 * CI i18n completeness checker (QA-UX-05).
 * Verifies en, hi, and pa locale JSON files have 100% key parity across namespaces.
 */
import fs from 'node:fs';
import path from 'node:path';

const LOCALES_ROOT = path.resolve(process.cwd(), 'admin/src/locales');
const LANGS = ['en', 'hi', 'pa'];

function flattenKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...flattenKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys;
}

const enDir = path.join(LOCALES_ROOT, 'en');
const namespaces = fs.readdirSync(enDir).filter((f) => f.endsWith('.json'));
let errors = 0;

for (const ns of namespaces) {
  const enKeys = new Set(
    flattenKeys(JSON.parse(fs.readFileSync(path.join(enDir, ns), 'utf8'))),
  );
  for (const lang of LANGS.slice(1)) {
    const targetPath = path.join(LOCALES_ROOT, lang, ns);
    if (!fs.existsSync(targetPath)) {
      console.error(`MISSING FILE: ${lang}/${ns}`);
      errors += 1;
      continue;
    }
    const langKeys = new Set(
      flattenKeys(JSON.parse(fs.readFileSync(targetPath, 'utf8'))),
    );
    for (const k of enKeys) {
      if (!langKeys.has(k)) {
        console.error(`MISSING KEY in ${lang}/${ns}: ${k}`);
        errors += 1;
      }
    }
  }
}

if (errors > 0) {
  console.error(`i18n check failed with ${errors} issue(s).`);
  process.exit(1);
}
console.log(`i18n parity OK across ${namespaces.length} namespaces (${LANGS.join(', ')}).`);
