import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const referenceLocale = 'en-US';
const languageNames = new Intl.DisplayNames('en', { type: 'language', fallback: 'none' });

// Officially assigned ISO 3166-1 alpha-2 region codes.
const regionCodes = new Set(`
  AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE
  BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD
  CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM
  DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF
  GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU
  ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN
  KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME
  MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA
  NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM
  PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI
  SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK
  TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI
  VN VU WF WS YE YT ZA ZM ZW
`.trim().split(/\s+/u));

let problems = 0;

function report(file, key, message) {
  console.error(`${file} [${JSON.stringify(key || '$')}]: ${message}`);
  problems++;
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function entries(directory) {
  try {
    return readdirSync(directory, { withFileTypes: true });
  } catch {
    report(directory, '', 'Cannot read directory');
    return [];
  }
}

function canonicalLocale(name) {
  try {
    return Intl.getCanonicalLocales(name.replaceAll('_', '-'))[0];
  } catch {
    return undefined;
  }
}

function isLocaleCode(code) {
  if (!code || !/^[a-z]{2,3}-[A-Z]{2}$/u.test(code)) return false;
  const [language, region] = code.split('-');
  try {
    return regionCodes.has(region) && languageNames.of(language) !== undefined;
  } catch {
    return false;
  }
}

function validateLocaleName(directory, name) {
  const canonical = canonicalLocale(name);
  if (!isLocaleCode(canonical)) {
    report(directory, '', 'Invalid language code; expected a known language-REGION code');
  } else if (canonical !== name) {
    report(directory, '', `Invalid language code; use ${canonical}`);
  }
}

function validateText(file, key, value) {
  if (value.trim() === '') report(file, key, 'Empty text');
  if (value !== value.trim()) report(file, key, 'Leading or trailing whitespace');
  if (/[<>]/u.test(value)) report(file, key, 'Angle brackets are forbidden');
  if (/https?:\/\/|www\./iu.test(value)) report(file, key, 'Web addresses are forbidden');
  if (/[\p{Cc}\u2028\u2029]/u.test(value)) {
    report(file, key, 'Control characters or line breaks are forbidden');
  }
}

function validateValues(file, object, prefix = '') {
  for (const [key, value] of Object.entries(object)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isObject(value)) {
      validateValues(file, value, path);
    } else if (typeof value !== 'string') {
      report(file, path, 'Expected text or an object');
    } else {
      validateText(file, path, value);
    }
  }
}

function readTranslation(file) {
  let data;
  try {
    data = JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    report(file, '', 'Cannot read or parse JSON');
    return;
  }
  if (!isObject(data)) {
    report(file, '', 'Expected a JSON object');
    return;
  }
  validateValues(file, data);
  return data;
}

function readLocale(directory) {
  const files = new Map();
  for (const entry of entries(directory)) {
    const file = join(directory, entry.name);
    if (!entry.isFile() || !entry.name.endsWith('.json')) {
      report(file, '', 'Expected a JSON file');
      continue;
    }
    files.set(entry.name, readTranslation(file));
  }
  return files;
}

// Sort complete placeholders so their order is flexible but their counts are fixed.
function placeholders(value) {
  return JSON.stringify((value.match(/\{\{[^{}]*\}\}/gu) ?? []).sort());
}

function compareValue(file, key, reference, value) {
  if (isObject(reference) && isObject(value)) {
    compareKeys(file, reference, value, key);
  } else if (typeof reference === 'string' && typeof value === 'string') {
    if (placeholders(reference) !== placeholders(value)) {
      report(file, key, 'Placeholders differ from en-US');
    }
  } else if (isObject(reference) !== isObject(value)) {
    report(file, key, 'Structure differs from en-US');
  }
}

function compareKeys(file, reference, object, prefix = '') {
  for (const [key, value] of Object.entries(reference)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (!Object.hasOwn(object, key)) {
      report(file, path, 'Missing key');
    } else {
      compareValue(file, path, value, object[key]);
    }
  }
  for (const key of Object.keys(object)) {
    if (!Object.hasOwn(reference, key)) {
      report(file, prefix ? `${prefix}.${key}` : key, 'Unexpected key');
    }
  }
}

function compareLocale(locale, files, reference) {
  for (const [name, expected] of reference) {
    const file = join('locales', locale, name);
    if (!files.has(name)) {
      report(file, '', 'Missing file');
    } else if (expected && files.get(name)) {
      compareKeys(file, expected, files.get(name));
    }
  }
  for (const name of files.keys()) {
    if (!reference.has(name)) {
      report(join('locales', locale, name), '', 'Unexpected file');
    }
  }
}

function validateLocales() {
  const locales = new Map();
  for (const entry of entries('locales')) {
    const directory = join('locales', entry.name);
    if (!entry.isDirectory()) {
      report(directory, '', 'Expected a language directory');
      continue;
    }
    validateLocaleName(directory, entry.name);
    locales.set(entry.name, readLocale(directory));
  }

  const reference = locales.get(referenceLocale);
  if (!reference) {
    report(join('locales', referenceLocale), '', 'Missing reference language');
    return;
  }
  for (const [locale, files] of locales) {
    if (locale !== referenceLocale) compareLocale(locale, files, reference);
  }
}

// Branches without translation texts are valid.
if (!existsSync('locales')) {
  console.warn('Warning: locales/ does not exist. No translations to validate.');
} else {
  validateLocales();
  if (problems > 0) {
    process.exitCode = 1;
  } else {
    console.log('All translations are valid.');
  }
}
