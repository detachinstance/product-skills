// Tries the checker on notes with a known answer, then on a small Git project. Usage: node test.mjs
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { check, log } from './check-news.mjs'

const EN = `# Release 2.4
| Ref | Change for people | Decision | Available to | Proof |
| --- | --- | --- | --- | --- |
| #88 | Extend a loan | announce | Members | [known: deployment log, 3 May] |
| #91 | Loan history | wait | Nobody, option off | [known: settings] |
| #85, a1b2c3d | Library updates | leave out | | |

## Release notes
### New
**Extend a loan.** Press Extend. [from: #88]

## Google Play
You can extend a loan. [from: #88]
`
const FR = `# Version 2.4
## Tableau de travail
| Réf. | Changement pour l’utilisateur | Décision | Disponible pour | Preuve |
| --- | --- | --- | --- | --- |
| ABC-12 | Prolonger un prêt | annoncer | Membres | [connu\u00a0: journal, 3 mai] |
| #91 | Historique | attendre | Personne | |
| #85 | Mises à jour | écarter | | |
## Nouveautés
**Prolongez un prêt.** Touchez Prolonger. [tiré de\u00a0: ABC-12]
## Dans l’appli (limite 40)
Prolongez un prêt. [tiré de : ABC-12]
`
const swap = (t, a, b) => { if (!t.includes(a)) throw new Error(`sample changed: ${a}`); return t.replace(a, () => b) }
const en = (a, b) => swap(EN, a, b), fr = (a, b) => swap(FR, a, b)
const C = (id, subject, body = '') => ({ id, subject, body })
// name, text, commits, expected remarks as "type" or "type@line"
const cases = [
  ['healthy, English', EN, [], []], ['healthy, French', FR, [], []], ['Windows line endings', EN.replace(/\n/g, '\r\n'), [], []],
  ['no proof', en('[known: deployment log, 3 May]', 'merged'), [], ['announced without proof that it is available, or for whom@4']],
  ['proof only assumed', fr('[connu\u00a0: journal, 3 mai]', '[supposé : à vérifier]'), [], ['announced without proof that it is available, or for whom@5']],
  ['decision still missing', en('3 May] |', '3 May] [missing: ask the data protection officer] |'), [], ['announced while something is still missing@4']],
  ['nobody named', en('Members', ''), [], ['announced without proof that it is available, or for whom']],
  ['decision empty', fr('attendre', ''), [], ['decision not recognised']],
  ['no reference', en('| #91 |', '| |'), [], ['line without a reference']],
  ['told although it waits', en('**Extend a loan.**', '**History.** See it. [from: #91]\n**Extend a loan.**'), [], ['announced although the table says otherwise@10']],
  ['reference unknown', en('Press Extend. [from: #88]', 'Press Extend. [from: #88, #99]'), [], ['change absent from the table@10']],
  ['#8 is not #88', en('| #88 |', '| #8 |'), [], ['change absent from the table', 'change absent from the table', 'to announce, but told nowhere']],
  ['bold paragraph without origin', en('## Google', '- **Faster.** Much faster.\n\n## Google'), [], ['paragraph tied to no change@12']],
  ['told nowhere', en('| #91 | Loan history | wait | Nobody, option off |', '| #91 | Loan history | announce | Members |'), [], ['to announce, but told nowhere@5']],
  ['text without origin', en('extend a loan. [from: #88]', 'extend a loan.'), [], ['text tied to no change']],
  ['Google Play, 500 characters', en('You can extend a loan.', 'é'.repeat(499) + '😀'), [], []],
  ['Google Play, 501 characters', en('You can extend a loan.', 'é'.repeat(501)), [], ['too long@12']],
  ['limit in the heading', fr('Prolongez un prêt. [', 'Prolongez un prêt depuis votre téléphone, le soir. ['), [], ['too long']],
  ['bold in a store', en('You can extend', 'You can **extend**'), [], ['formatting that a store shows as it is']],
  ['ticket and marks in public', en('You can extend a loan.', 'You can extend a loan (#88). [assumed: ask]'), [], ['team word in a public text', 'team word in a public text']],
  ['commits all sorted', EN, [C('a1b2c3d4e', 'chore: update'), C('ffff111', 'feat: extend (#88)')], []],
  ['commit forgotten', EN, [C('ffff222', 'feat: old codes stop on 30 June (#90)')], ['commit absent from the table']],
  ['undone by its title', EN, [C('ffff333', 'Revert "feat: extend (#88)"'), C('ffff111', 'feat: extend (#88)')], ['announced, but undone by a later commit@4']],
  ['undone by its identifier', en('#85, a1b2c3d', '#85, #92'), [C('ffff333', 'revert: extend again (#92)', 'This reverts commit ffff1112345.'), C('ffff111', 'feat: extend (#88)')], ['announced, but undone by a later commit@4']],
]
let failed = 0
const verdict = (ok, name, d = '') => { if (!ok) failed++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${ok ? '' : ': ' + d}`) }
for (const [name, text, commits, want] of cases) {
  const { remarks } = check(text, commits)
  verdict(remarks.length === want.length && want.every((w) => remarks.some((r) => w === r.type || w === `${r.type}@${r.line}`)), name, JSON.stringify(remarks))
}
const dir = mkdtempSync(join(tmpdir(), 'check-news-'))
try {
  const git = (...a) => execFileSync('git', ['-C', dir, '-c', 'user.name=t', '-c', 'user.email=t@example.org', '-c', 'commit.gpgsign=false', '-c', 'tag.gpgsign=false', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
  const commit = (m) => git('commit', '-q', '--allow-empty', '-m', m)
  git('init', '-q', '-b', 'main'); commit('start'); git('tag', 'v1')
  git('checkout', '-q', '-b', 'work'); commit('wip'); git('checkout', '-q', 'main')
  git('merge', '-q', '--no-ff', 'work', '-m', 'Merge pull request #88 from work'); commit('chore: update (#85)'); git('tag', 'v2'); commit('later (#95)')
  verdict(log('v1..v2', dir).map((c) => c.subject).join() === 'chore: update (#85),Merge pull request #88 from work', 'one entry for each pull request, nothing after the version')
  const file = join(dir, 'notes.md'), run = (...a) => spawnSync(process.execPath, [fileURLToPath(new URL('check-news.mjs', import.meta.url)), ...a], { encoding: 'utf8' })
  writeFileSync(file, EN); verdict(run(file, '--range', 'v1..v2', '--repo', dir).status === 0, 'exit 0')
  const late = run(file, '--range', 'v1..main', '--repo', dir); verdict(late.status === 1 && late.stdout.includes('commit absent from the table') && late.stdout.includes('(#95)'), 'exit 1', late.stdout)
  verdict(run(file, '--text', 'google play').stdout === 'You can extend a loan.\n', '--text gives the clean text')
  verdict(run(file, '--text', 'App Store').status === 2, '--text, unknown heading')
  verdict(JSON.parse(run(file, '--json').stdout).rows === 3, '--json')
  verdict(run(file, '--range', 'v1..v9', '--repo', dir).status === 2 && run(file, '--range=--output=x..y', '--repo', dir).status === 2, 'range unknown or dangerous')
  writeFileSync(file, '# Nothing\n'); verdict(run(file).status === 2 && run(join(dir, 'none.md')).status === 2 && run().status === 2, 'no table, no file, wrong use')
  verdict(run('--help').status === 0, '--help')
} finally { rmSync(dir, { recursive: true, force: true }) }
console.log(failed ? `\n${failed} failed` : '\nAll good'); process.exitCode = failed ? 1 : 0
