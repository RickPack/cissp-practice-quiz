import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GLOSSARY, ENTRY_COUNT, TERM_RE, glossaryFor } from '../lib/glossary.js';
import { loadJSON } from './fixtures.mjs';

const bank = loadJSON('data/manifest.json').batches.flatMap((b) => loadJSON(`data/${b.file}`));
const texts = (q) => [q.stem, ...Object.values(q.options), q.explanation, ...Object.values(q.distractor_rationales)];

// Words in capitals or mixed case that need no entry: everyday terms, names, and emphasis.
const PLAIN = new Set(('HR ID OS CEO DVD QR USB GPS CO2 II DevOps DevSecOps LaPadula CycloneDX OpenAPI OpenID HttpOnly SameSite STARTTLS DIGEST MITRE BitLocker NetFlow GraphQL TXT HQ ' +
  'BEST MOST FIRST NOT LEAST PRIMARY NEXT MAIN ONLY ALL TRUE FALSE GREATEST LAST EXCEPT HIGHEST MAXIMUM STRONGEST REQUIRED PRIMARILY EARLY BEFORE ENTITY NO AND OR IS IT IN TO').split(' '));
const CAPS = /(?<![A-Za-z0-9])(?=[A-Za-z0-9]*[A-Z][A-Za-z0-9]*[A-Z])[A-Za-z][A-Za-z0-9]{1,8}(?![A-Za-z0-9])/g;

test('every abbreviation in the CISSP questions, options, and explanations is in the glossary', () => {
  const missing = new Map();
  for (const q of bank) {
    for (const t of texts(q)) {
      const known = new Set(glossaryFor([t], q.domain).map((g) => g.abbr));
      // A term whose meaning depends on the domain must have a meaning for this one.
      for (const [, term] of t.matchAll(TERM_RE)) if (['MAC', 'SP'].includes(term) && !known.has(term)) missing.set(`${term} (domain ${q.domain})`, q.id);
      for (const [word] of t.replace(TERM_RE, ' ').matchAll(CAPS)) {
        if (!PLAIN.has(word) && !PLAIN.has(word.replace(/s$/, ''))) missing.set(word, q.id);
      }
    }
  }
  assert.deepEqual([...missing], [], 'add these to lib/glossary.js');
});

test('entries are unique, complete, and short enough for a phone', () => {
  assert.equal(GLOSSARY.size, ENTRY_COUNT, 'no duplicates');
  for (const { abbr, name, meaning } of GLOSSARY.values()) {
    assert.ok(name && name !== abbr, abbr);
    assert.match(meaning, /^[A-Z].*\.$/, abbr);
    assert.ok(meaning.length <= 90, `${abbr}: ${meaning.length}`);
  }
});

test('the RPO explanation that prompted this now says what RPO is', () => {
  const q = bank.find((x) => x.id === 'D1-0090');
  assert.deepEqual(glossaryFor([q.explanation], q.domain), [
    { abbr: 'RPO', name: 'Recovery Point Objective', meaning: 'The most data, measured in time, that can be lost.' },
  ]);
});

test('an abbreviation used only in an answer option is explained too', () => {
  const q = bank.find((x) => x.id === 'D3-0053');
  assert.ok(Object.values(q.options).some((t) => t.includes('UEFI')) && !q.explanation.includes('UEFI'));
  assert.ok(glossaryFor(Object.values(q.options), q.domain).some((g) => g.name === 'Unified Extensible Firmware Interface'));
  assert.match(readFileSync(new URL('../app.js', import.meta.url), 'utf8'), /glossaryFor\(\[q\.stem, \.\.\.Object\.values\(q\.options\), \.\.\.texts\]/);
});

const names = (text, domain = 1) => glossaryFor([text], domain).map((g) => g.name);

test('the longest term wins, and each is listed once in order of use', () => {
  assert.deepEqual(names('A SOC 2 report goes to the SOC, and another SOC 2.'), ['System and Organization Controls 2', 'Security Operations Center']);
  assert.deepEqual(glossaryFor(['PCI DSS and MTA-STS', 'ATT&CK, TACACS+, SD-WAN'], 4).map((g) => g.abbr), ['PCI DSS', 'MTA-STS', 'ATT&CK', 'TACACS+', 'SD-WAN']);
  assert.deepEqual(names('SNMPv1 and SNMPv3 are both SNMP. VPNs too.'), ['Simple Network Management Protocol', 'Virtual Private Network']);
});

test('parts of longer words do not match, and nothing is made up', () => {
  assert.deepEqual(names('CASBAH, HMACX, xAPI, and ordinary words like can and risk'), []);
  assert.deepEqual(glossaryFor([undefined, null, ''], 1), []);
});

test('MAC follows the exam domain, and shows nothing where the meaning is unclear', () => {
  assert.deepEqual(names('MAC filtering', 4), ['Media Access Control']);
  assert.deepEqual(names('Under MAC, labels decide', 5), ['Mandatory Access Control']);
  assert.deepEqual(names('A MAC', 3), []);
  assert.deepEqual(names('An SP trusts the IdP', 5), ['Service Provider', 'Identity Provider']);
});

test('the glossary appears only with an explanation, never while a question is open', () => {
  const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  const body = (name) => app.slice(app.indexOf(`function ${name}(`), app.indexOf('\n}\n', app.indexOf(`function ${name}(`)));
  assert.equal(app.match(/glossaryList\(/g).length, 4, 'its definition and three uses');
  for (const name of ['renderFeedback', 'reviewItem', 'commuteResult']) assert.match(body(name), /glossaryList\(/, name);
  assert.doesNotMatch(body('renderQuestion'), /glossary/);
});
