// Tries the checker on specifications with a known answer. Usage: node test.mjs
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { check } from './check-spec.mjs'

const EN = `# Borrow a tool
**Document**: specification
## Decision
Build the reminder or not.
## Problem
Tools come back late. [known: loan register, May]
## People
- Borrowers with a phone. [assumed: ask at the desk]
## Evidence
What we have:
| Fact | Mark |
| --- | --- |
| 14 late loans out of 90 | [known: [register](a.csv), May] |
## Goal and measures
| Measure | Today | Target |
| --- | --- | --- |
| Late loans | 14 of 90 [known: register] | 7 of 90 |
| Calls to the desk | not measured | set after a month |
## What must not get worse
| Measure | Today |
| --- | --- |
| Loans | 90 [known: register] |
## Scope
In: one reminder.
## Main journey
1. The borrower reads the reminder.
## Difficult cases
No phone number: the desk calls.
## Accessibility
Readable by a screen reader.
## Personal data
Phone number, kept until the return.
## Roll-out and way back
One branch first.
## User stories
### S1. Be reminded
**Given** a loan due tomorrow, **when** 9:00 comes, **then** the borrower gets a message.
## Open questions
| Question | Owner |
| --- | --- |
| Who pays for messages? | Treasurer |
`
const FR = `# Emprunter un outil
**Document** : spécification
## Décision attendue
Faire le rappel ou non.
## Problème
Les outils reviennent en retard. [connu : registre des prêts, mai]
## Personnes concernées
- Les emprunteurs. [supposé : à demander à l’accueil]
## Ce que nous savons
- 14 retards sur 90 prêts. [connu : registre]
## Objectif et mesures
| Mesure | Aujourd’hui | Cible |
| --- | --- | --- |
| Retards | 14 sur 90 [connu : registre] | 7 sur 90 |
| Appels | non mesuré | à fixer |
## Ce qui ne doit pas se dégrader
| Mesure | Aujourd’hui |
| --- | --- |
| Prêts | non mesuré |
## Périmètre
Un rappel.
## Parcours principal
1. L’emprunteur lit le rappel.
## Cas difficiles
Sans numéro, l’accueil appelle.
## Accessibilité
Lisible avec un lecteur d’écran.
## Données personnelles
Le numéro, conservé jusqu’au retour.
## Mise en service et retour arrière
Une antenne d’abord.
## User stories
### S1. Recevoir un rappel
**Étant donné** un prêt à rendre demain, **quand** il est 9 h, **alors** le message part.
## Questions ouvertes
- Qui paie les messages ? Responsable : la trésorerie.
`
const NOTE = '# T\nDocument: opening note\n## Decision\nStudy or not.\n## Problem\nLate. [known: register]\n## People\nBorrowers. [missing: the desk]\n## Evidence\nNone. [missing: the desk]\n## Open questions\nNone.\n'
const LAUNCH = '# T\nDocument: launch check\n## Decision\nOpen or wait.\n## Readiness\n- Way back tried. [known: trial of 3 May]\n## Goal and measures\n| Measure | Today |\n|---|---|\n| Late | 14 [known: register] |\n## What must not get worse\n| Measure | Today |\n|---|---|\n| Loans | not measured |\n## Roll-out and way back\nOne branch.\n## Open questions\nNone.\n'
const swap = (t, a, b) => { if (!t.includes(a)) throw new Error(`sample changed: ${a}`); return t.replace(a, () => b) }
const en = (a, b) => swap(EN, a, b), fr = (a, b) => swap(FR, a, b)
// name, text, expected remarks as "type" or "type@line"
const cases = [
  ['healthy, English', EN, []], ['healthy, French', FR, []], ['healthy note', NOTE, []], ['healthy launch check', LAUNCH, []],
  ['Windows line endings', EN.replace(/\n/g, '\r\n'), []],
  ['non-breaking spaces in marks', FR.replace(/\[(connu|supposé) :/g, '[$1\u00a0:'), []],
  ['numbered headings', EN.replace(/^## /gm, '## 1. '), []],
  ['section missing', en('## Accessibility\nReadable by a screen reader.\n', ''), ['section missing@1']],
  ['section empty', en('Readable by a screen reader.\n', ''), ['section empty']],
  ['claim without mark', en(' [known: loan register, May]', ''), ['claim without mark@6']],
  ['claim without mark in a row', en('[known: [register](a.csv), May]', 'register'), ['claim without mark@13']],
  ['mark on the next line of the paragraph', en('late. [known', 'late.\n[known'), []],
  ['source given in its own column', en('| Fact | Mark |', '| Fact | Source |').replace('[known: [register](a.csv), May]', 'register, May'), []],
  ['empty source column', en('| Fact | Mark |', '| Fact | Source |').replace('[known: [register](a.csv), May]', '?'), ['claim without mark@13']],
  ['mark written as code', en('[known: loan register, May]', '`[known: loan register, May]`'), []],
  ['mark without source', en('[known: loan register, May]', '[known]'), ['mark without source, test or person']],
  ['French mark without source', fr('[connu : registre des prêts, mai]', '[connu : ?]'), ['mark without source, test or person']],
  ['no value today', en('not measured', 'TBD'), ['measure without a value today@18', 'left to fill@18']],
  ['value without source', fr('14 sur 90 [connu : registre] |', '14 sur 90 |'), ["today's value without source@14"]],
  ['goal in prose only', en('| Measure | Today |\n| --- | --- |\n| Loans | 90 [known: register] |', 'Loans stay stable.'), ['no table of measures with a "today" column']],
  ['story without example', fr('**alors** le message part', 'le message part'), ['story without example']],
  ['no story heading', en('### S1. Be', '### Be'), ['no story recognised']],
  ['question without owner, row', en('Treasurer', 'to be defined'), ['open question without owner']],
  ['question without owner, item', fr(' Responsable : la trésorerie.', ''), ['open question without owner']],
  ['vague, English', en('One branch first.', 'Easy to stop, etc.'), ['vague word', 'vague word']],
  ['vague, French', fr('Une antenne d’abord.', 'Un parcours rapide et intuitif.'), ['vague word', 'vague word']],
  ['vague word with its figure', en('One branch first.', 'A fast page: under 2 s.'), []],
  ['vague word in a quotation', fr('Une antenne d’abord.', 'La direction demande « un parcours rapide ».'), []],
  ['word inside another', en('One branch first.', 'Breakfast and fast-food outlets first.'), []],
  ['code and comments are ignored', EN + '\n```\nTBD easy\n```\n<!-- quick -->\n', []],
]
let failed = 0
const verdict = (ok, name, d = '') => { if (!ok) failed++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${ok ? '' : ': ' + d}`) }
for (const [name, text, want] of cases) {
  const { remarks } = check(text)
  verdict(remarks.length === want.length && want.every((w) => remarks.some((r) => w === r.type || w === `${r.type}@${r.line}`)), name, JSON.stringify(remarks))
}
verdict(check(NOTE, { kind: 'spec' }).remarks.length === 8, '--kind asks for the sections of that kind')
const dir = mkdtempSync(join(tmpdir(), 'check-spec-'))
try {
  const file = join(dir, 'a.md'), run = (...a) => spawnSync(process.execPath, [fileURLToPath(new URL('check-spec.mjs', import.meta.url)), ...a], { encoding: 'utf8' })
  writeFileSync(file, EN); verdict(run(file).status === 0, 'exit 0')
  writeFileSync(file, en('Treasurer', '')); const r = run(file), line = EN.split('\n').findIndex((l) => l.includes('Treasurer')) + 1
  verdict(r.status === 1 && r.stdout.includes(`a.md:${line}  open question`), 'exit 1, with file and line', r.stdout)
  verdict(JSON.parse(run(file, '--json').stdout)[0].remarks.length === 1, '--json')
  writeFileSync(file, ' '); verdict(run(file).status === 2, 'empty file')
  verdict(run(join(dir, 'none.md')).status === 2, 'missing file')
  verdict(run().status === 2 && run(file, '--kind', 'x').status === 2 && run(file, '--nope').status === 2, 'wrong use')
  verdict(run('--help').status === 0, '--help')
} finally { rmSync(dir, { recursive: true, force: true }) }
console.log(failed ? `\n${failed} failed` : '\nAll good'); process.exitCode = failed ? 1 : 0
