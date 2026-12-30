// Tries the checker on comparisons with a known answer. Usage: node test.mjs
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { check, day } from './check-comparison.mjs'

const EN = `# Lend tools
## Decision
Charge or not. [known: S3]
## Comparison
| Criterion | Us | Rivet | Paper register |
| --- | --- | --- | --- |
| Price | Free [known: S3] | $12 a month, tax not stated [known: S1] | $0 [assumed: ask the desk] |
| Works offline | No [known: S3] | not found [missing: help pages, 4 May] | Yes [known: S2, S3] |
## Where others are better
Paper needs no phone. [known: S2]
## Sources
| No. | Where | Kind | Read on | What it says |
| --- | --- | --- | --- | --- |
| S1 | [Prices](https://rivet.example/pricing) | company | 2027-05-04 | "$12/month" |
| S2 | Visit to the desk | seen | 1 May 2027 | A register |
| S3 | Loan export | ours | May 2, 2027 | 90 loans |
`
const FR = `# Prêter des outils
## Décision attendue
Faire payer ou non.
## Comparaison
| Critère | Pourquoi | Rivet |
| --- | --- | --- |
| Prix | Budget voté | 12 € TTC par mois [connu : S1] |
| Hors connexion | Cave sans réseau | non trouvé [manquant : aide en ligne] |
## Là où les autres sont meilleurs
Rivet envoie les rappels. [connu : S1]
## Sources
| N° | Où | Nature | Lue le | Ce qu’elle dit |
| --- | --- | --- | --- | --- |
| S1 | https://rivet.example/tarifs | entreprise | 1er mai 2027 | « 12 € TTC » |
`
const swap = (t, a, b) => { if (!t.includes(a)) throw new Error(`sample changed: ${a}`); return t.replace(a, () => b) }
const en = (a, b) => swap(EN, a, b), fr = (a, b) => swap(FR, a, b)
// name, text, expected remarks as "type" or "type@line"
const cases = [
  ['healthy, English', EN, []], ['healthy, French', FR, []],
  ['Windows line endings', EN.replace(/\n/g, '\r\n'), []],
  ['non-breaking spaces', FR.replace(/ :/g, '\u00a0:').replace('12 €', '12\u00a0€'), []],
  ['numbered headings', EN.replace(/^## /gm, '## 1. '), []],
  ['section missing', en('## Where others are better\nPaper needs no phone. [known: S2]\n', ''), ['section missing@1']],
  ['cell without a mark', en('Free [known: S3]', 'Free'), ['cell without a mark@7']],
  ['empty cell', fr('non trouvé [manquant : aide en ligne]', '?'), ['empty cell@8']],
  ['row too short', fr(' non trouvé [manquant : aide en ligne] |', ''), ['empty cell@8']],
  ['source not in the list', en('[known: S2, S3]', '[known: S2, S8]'), ['source not in the list@8']],
  ['known without a number', en('Yes [known: S2, S3]', 'Yes [known: their site]'), ['known, without a number of the list@8']],
  ['mark that says nothing', en('[missing: help pages, 4 May]', '[missing]'), ['mark without source, test or place searched@8']],
  ['"no" without proof', en('not found [missing', 'No [missing'), ['"no" without proof@8']],
  ['price without a period', en('$12 a month, tax', '$12, tax'), ['price without a period@7']],
  ['price without tax', fr('12 € TTC', '12 €'), ['price that says nothing about tax@7']],
  ['price with decimals, amount last', fr('12 € TTC par mois', '12,50 €'), ['price without a period', 'price that says nothing about tax']],
  ['no date', en('2027-05-04', ''), ['date missing or unclear@14']],
  ['ambiguous date', fr('1er mai 2027', '01/05/2027'), ['date missing or unclear']],
  ['impossible date', en('2027-05-04', '2027-02-30'), ['date missing or unclear']],
  ['future date', en('2027-05-04', '2028-05-04'), ['date in the future']],
  ['old source', en('2027-05-04', '2026-05-04'), ['source to read again@14']],
  ['unknown kind', en('| company |', '| internet |'), ['kind of source not recognised']],
  ['company without an address', fr('https://rivet.example/tarifs', 'leur site'), ['company source without an address']],
  ['source without a place', en('Visit to the desk', '?'), ['source without a place']],
  ['source twice', en('| S2 | Visit', '| S3 | Visit'), ['source number used twice', 'source not in the list', 'source not in the list']],
  ['source never used', en('| S3 | Loan', '| S4 | Mail | ours | 2 May 2027 | x |\n| S3 | Loan'), ['source never used@16']],
  ['known from an extract only', fr('« 12 € TTC »', 'Extrait, page non ouverte'), ['known from a page that was not opened@7', 'known from a page that was not opened@10']],
  ['assumed from an extract', en('| A register |', '| Extract, page not opened |').replaceAll('[known: S2', '[assumed: S2'), []],
  ['does not apply', en('$0 [assumed: ask the desk]', 'Does not apply: no fee'), []],
  ['comments and code are ignored', EN + '\n<!-- [known: S9] -->\n```\n[known: S9]\n```\n', []],
  ['no tables', '# T\n## Decision\nx\n## Comparison\nx\n## Where others are better\nx\n## Sources\nx\n', ['no comparison table', 'no table of sources']],
]
let failed = 0
const verdict = (ok, name, d = '') => { if (!ok) failed++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${ok ? '' : ': ' + d}`) }
for (const [name, text, want] of cases) {
  const { remarks } = check(text, { on: '2027-05-10' })
  verdict(remarks.length === want.length && want.every((w) => remarks.some((r) => w === r.type || w === `${r.type}@${r.line}`)), name, JSON.stringify(remarks))
}
verdict(day('4 août 2027') === day('2027-08-04') && day('August 4, 2027') === day('2027-08-04'), 'dates written in both languages')
const dir = mkdtempSync(join(tmpdir(), 'check-comparison-'))
try {
  const file = join(dir, 'a.md'), run = (...a) => spawnSync(process.execPath, [fileURLToPath(new URL('check-comparison.mjs', import.meta.url)), ...a], { encoding: 'utf8' })
  writeFileSync(file, EN); verdict(run(file, '--on', '2027-05-10').status === 0, 'exit 0')
  const r = run(file, '--on', '2027-05-10', '--days', '7')
  verdict(r.status === 1 && r.stdout.includes('a.md:15  source to read again') && r.stdout.includes('remarks: 2.'), 'exit 1, with file and line', r.stdout)
  verdict(JSON.parse(run(file, '--json', '--on', '2027-05-10').stdout)[0].cells === 6, '--json')
  writeFileSync(file, ' '); verdict(run(file).status === 2, 'empty file')
  verdict(run(join(dir, 'none.md')).status === 2, 'missing file')
  verdict([run(), run(file, '--days', 'x'), run(file, '--on', 'x'), run(file, '--nope')].every((x) => x.status === 2), 'wrong use')
  verdict(run('--help').status === 0, '--help')
} finally { rmSync(dir, { recursive: true, force: true }) }
console.log(failed ? `\n${failed} failed` : '\nAll good'); process.exitCode = failed ? 1 : 0
