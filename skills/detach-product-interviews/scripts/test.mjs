// Tries the checker on findings with a known answer. Usage: node test.mjs
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { check, readKey } from './check-quotes.mjs'

const FILES = {
  'ines-1.txt': `Call of 3 May.
Alex: How did you choose the last book?
Ines: I asked Rosa at the desk. I don't think I would use an app, honestly. It’s… it's too slow.
Alex: You would pay for it, right?
Ines: Oh yes, I would pay [laughs] tomorrow! Nine euros, 5 % more, whatever.
Ines: On Monday I took three books back.`,
  'ines-2.vtt': `WEBVTT

1
00:00:04.000 --> 00:00:07.000
<v Ines>I took back two books

2
00:00:07.500 --> 00:00:09.000
<v Ines>and kept one.`,
  'tom.txt': `[00:10] Alex: Et vous ?
[00:14] Tom : J'ai demandé à l'accueil, mardi. Le cœur du problème, c'est l'attente.
[00:31] Alex: D'accord.
Tom : Mes voisins détestent l'application.`,
  'lea.txt': `Lea Martin  0:12
I looked at the shelf.
Alex  0:15
And then?
Lea Martin  0:20
Nothing. Note: it was closed.`,
  'notes.txt': '- asked the desk twice, no figure\n',
}
const KEY = `# private
P1 | ines-1.txt | Ines
P1 | ines-2.vtt | Ines
P2 | tom.txt | Tom
P3 | lea.txt | Lea Martin
P4 | notes.txt | notes
hide | Rosa
`
const key = readKey(KEY, (p) => FILES[p])
const GOOD = `# Findings
### F1. People ask at the desk
**For**: 3 of 4 (P1, P2, P4)
- P1:3, did: "I asked [a librarian] at the desk."
- P2@00:14, did: « J’ai demandé à l’accueil, mardi. »
- P4:1, did, from notes: asked twice.
**Against**: 0 of 4
**Not raised**: 1 of 4 (P3)
### F2. Books come back
**Both**: 1 of 4 (P1)
- P1:6, did: "On Monday I took three books back."
- P1.2:5-9, did: "I took back two books and kept one."
**Not raised**: 3 of 4 (P2, P3, P4)
## Limits
Waiting matters: « Le coeur du problème, c'est l'attente » (P2:2).
- P3:2, did: "I looked at the shelf."
`
const swap = (a, b) => { if (!GOOD.includes(a)) throw new Error(`sample changed: ${a}`); return GOOD.replace(a, () => b) }
const more = (l) => `${GOOD}${l}\n`
// name, text, expected faults, notes that must be present
const cases = [
  ['healthy: typography, languages, times, two files, notes', GOOD, [], ['replaced']],
  ['healthy, Windows line endings', GOOD.replace(/\n/g, '\r\n'), []],
  ['one word changed', swap('three books', 'four books'), ['quote not found word for word']],
  ['invented quote', more('"I love this product" (P1:3)'), ['quote not found word for word']],
  ['figure sign changed', more('"Nine euros, 5 more" (P1:5)'), ['quote not found word for word']],
  ['accent changes the word', swap('demandé à', 'demandé a'), ['quote not found word for word']],
  ['quote of the interviewer', more('"You would pay for it, right?" (P1:4)'), ['said by somebody else']],
  ['question cited as a question', more('Leading question: "You would pay for it, right?" (P1:4)'), []],
  ['question inside a finding', swap('**Both**: 1 of 4 (P1)\n', '**Both**: 1 of 4 (P1)\n- P1:4, question: "You would pay for it, right?"\n'), []],
  ['quote across two turns', more('"right? Oh yes" (P1:4)'), ['quote joins two turns']],
  ['sound mark in the source', more('"Oh yes, I would pay tomorrow!" (P1:5)'), []],
  ['quote from another person', more('"I looked at the shelf." (P2:2)'), ['quote from another source']],
  ['wrong line', swap('P1:6', 'P1:3'), ['wrong place']],
  ['wrong time', swap('P2@00:14', 'P2@00:31'), ['wrong place']],
  ['beginning removed', more('"I would use an app" (P1:3)'), [], ['starts inside a sentence', 'stops inside a sentence']],
  ['cut shown', more('"I asked […] honestly." (P1:3)'), [], ['cut']],
  ['cut not shown', more('"I asked Rosa at the desk, honestly." (P1:3)'), ['quote not found word for word', 'name to hide']],
  ['ellipsis at the ends', more('"[…] I would use an app […]" (P1:3)'), []],
  ['label alone on its line, colon in a sentence', more('"Nothing. Note: it was closed." (P3:6)'), []],
  ['notes presented as speech', more('"asked the desk twice" (P4:1)'), ['notes quoted as speech']],
  ['quote without a place', more('One said "I asked at the desk".'), ['quote without a place']],
  ['quote never closed', more('« J’ai demandé (P2:2)'), ['quote not closed on its line']],
  ['unknown person', more('See P9:3.'), ['unknown place']],
  ['count and list differ', swap('3 of 4 (P1, P2, P4)', '4 of 4 (P1, P2, P4)'), ['count differs from the list']],
  ['total of files, not of people', swap('3 of 4 (P1, P2, P4)', '3 of 5 (P1, P2, P4)'), ['wrong total']],
  ['somebody forgotten', swap('**Not raised**: 1 of 4 (P3)\n', ''), ['person not placed']],
  ['counted without proof', swap('- P4:1, did, from notes: asked twice.\n', ''), ['counted without proof']],
  ['proof not counted', swap('3 of 4 (P1, P2, P4)', '2 of 4 (P1, P2)').replace('1 of 4 (P3)', '2 of 4 (P3, P4)'), ['proof not counted']],
  ['kind missing', swap('P1:6, did:', 'P1:6:'), ['kind missing']],
  ['hearsay counted', `### F1. Dislike\n**Pour** : 1 sur 4 (P2)\n- P2:4, rapporte : « Mes voisins détestent l'application. »\n**Non abordé** : 3 sur 4 (P1, P3, P4)\n`, ['counted on hearsay'], ['never cited']],
  ['act and promise together', swap('- P2@00:14, did', '- P2@00:14, would'), ['acts and promises counted together']],
  ['no count', '### F1. A\n- P1:6, did: "On Monday I took three books back."\n', ['count missing']],
  ['no finding', 'Nothing.\n', ['no finding recognised']],
  ['speaker name', more('Ines said so.'), ['name to hide']],
  ['name inside another word', more('Rosary beads.'), []],
  ['contact details and file', more('a.b@example.org\n06 39 98 00 11\nines-1.txt'), ['e-mail address', 'phone number', 'source file named']],
  ['date is not a phone', more('09-12-2026, 2026-12-09, 14:30'), []],
  ['percentage', more('75 % of people'), [], ['percentage']],
]
let failed = 0
const verdict = (ok, name, d = '') => { if (!ok) failed++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${ok ? '' : ': ' + d}`) }
for (const [name, text, want, notes = []] of cases) {
  const r = check(text, key)
  verdict(r.faults.length === want.length && want.every((w) => r.faults.some((x) => x.type === w)) && notes.every((w) => r.notes.some((x) => x.type === w)), name, JSON.stringify(r))
}
const dir = mkdtempSync(join(tmpdir(), 'check-quotes-'))
try {
  const at = (n) => join(dir, n), put = (n, t) => writeFileSync(at(n), t)
  const run = (...a) => spawnSync(process.execPath, [fileURLToPath(new URL('check-quotes.mjs', import.meta.url)), ...a], { encoding: 'utf8' })
  for (const [n, t] of Object.entries(FILES)) put(n, t)
  put('key.txt', KEY); put('f.md', GOOD)
  verdict(run(at('f.md'), '--key', at('key.txt')).status === 0, 'exit 0')
  put('f.md', swap('P1:6', 'P1:3')); const r = run(at('f.md'), '--key', at('key.txt'))
  verdict(r.status === 1 && r.stdout.includes('f.md:11  wrong place'), 'exit 1, with file and line', r.stdout + r.stderr)
  verdict(JSON.parse(run(at('f.md'), '--key', at('key.txt'), '--json').stdout).faults.length === 1, '--json')
  put('k2.txt', KEY.replace('| Tom', '| Thomas')); const s = run(at('f.md'), '--key', at('k2.txt'))
  verdict(s.status === 2 && s.stderr.includes('Found:') && s.stderr.includes('Tom'), 'speaker absent from the transcript', s.stderr)
  put('k3.txt', 'P1 | none.txt | A'); verdict(run(at('f.md'), '--key', at('k3.txt')).status === 2, 'missing transcript')
  put('k4.txt', 'hello'); verdict(run(at('f.md'), '--key', at('k4.txt')).status === 2, 'unreadable key')
  put('a.docx', 'PK\0'); put('k5.txt', 'P1 | a.docx | A'); verdict(run(at('f.md'), '--key', at('k5.txt')).status === 2, 'not a text file')
  put('e.md', ' '); verdict(run(at('e.md'), '--key', at('key.txt')).status === 2, 'empty findings')
  verdict(run().status === 2 && run(at('f.md')).status === 2 && run('--nope').status === 2, 'wrong use')
  verdict(run('--help').status === 0, '--help')
} finally { rmSync(dir, { recursive: true, force: true }) }
console.log(failed ? `\n${failed} failed` : '\nAll good'); process.exitCode = failed ? 1 : 0
