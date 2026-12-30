// Tries the calculation on tables with a known answer. Usage: node test.mjs
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { analyse, range, read } from './try-order.mjs'

let failed = 0
const same = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) failed++; console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${ok ? '' : `: ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`}`) }
const ends = (s) => { const r = range(s); return r && [r.low, r.high] }
for (const [cell, want] of [['3', [3, 3]], ['2 to 4 weeks', [2, 4]], ['2 à 3 semaines', [2, 3]], ['2–3', [2, 3]], ['4-2', [2, 4]], ['2,5', [2.5, 2.5]], ['1 200', [1200, 1200]],
  ['5 to 44 of 118 [assumed: count in May 2027]', [5, 44]], ['14 sur 90 [connu : registre]', [14, 14]], ['0 to 10 %', [0, 10]],
  ['not estimated', null], ['[missing: ask 2 engineers]', null], ['-3', null], ['3 + 4 + 5', null], ['', null]]) same(`reads "${cell}"`, ends(cell), want)
same('"at least" is noticed', range('at least 20').open, true)

const T = (rows, head = '| Item | Gain | Effort | Needs |') => `Text\n\n| Date | Who |\n|---|---|\n| May | desk |\n\n${head}\n|---|---|---|---|\n${rows.map((r) => `| ${r} |`).join('\n')}\n`
const run = (rows, low, high = low, head) => analyse(read(T(rows, head)), { low, high })
const solid = run(['C1 a | 40 to 50 | 2 | ', 'C2 b | 10 to 12 | 2 | ', 'C3 c | 1 | 2 | '], 4)
same('solid choice', [solid.base.chosen, solid.trials.filter((t) => t.enters.length).length], [['C1', 'C2'], 0])
same('solid ranks', solid.order.map((x) => [x.from, x.to]), [[1, 1], [2, 2], [3, 3]])
const frail = run(['C1 a | 4 to 12 | 2 | ', 'C2 b | 7 | 2 | '], 2)
same('fragile: names the value that changes the choice', frail.trials.filter((t) => t.enters.length).map((t) => [t.what, t.enters, t.leaves]), [['C1 gain 4', ['C2'], ['C1']]])
same('fragile ranks', frail.order.map((x) => [x.from, x.to]), [[1, 2], [1, 2]])
same('an obligation comes before a better ratio', run(['C1 a | 90 | 2 | ', 'C2 b | must | 3 | '], 4).base.chosen, ['C2'])
same('obligations beyond the capacity', run(['C1 a | 9 | 2 | ', 'C2 b | must | 5 | '], 4).base.short, true)
same('a need comes first', run(['C1 a | 90 | 2 | C2', 'C2 b | 1 | 2 | '], 4).base.chosen, ['C2', 'C1'])
same('no item without its need', run(['C1 a | 90 | 2 | C2', 'C2 b | 1 | 9 | '], 4).base.chosen, [])
same('no gain, not chosen', run(['C1 a | 9 | 2 | ', 'C2 b | 0 | 1 | '], 4).base.chosen, ['C1'])
same('no gain, but needed by another', run(['C1 a | 9 | 2 | C2', 'C2 b | 0 | 1 | '], 4).base.chosen, ['C2', 'C1'])
same('missing effort is not compared', run(['C1 a | 9 | 2 | ', 'C2 b | 90 | [missing: the team] | '], 4).skipped.map((x) => [x.id, x.lacks]), [['C2', 'effort']])
same('capacity as a range', run(['C1 a | 9 | 2 | ', 'C2 b | 5 | 2 | '], 3, 5).trials.map((t) => t.leaves), [['C2'], []])
same('French headings', run(['C1 a | 9 | 2 à 3 | ', 'C2 b | obligation | 1 | '], 4, 4, '| Sujet | Gain | Charge | Dépend de |').base.chosen, ['C2', 'C1'])

const dir = mkdtempSync(join(tmpdir(), 'try-order-'))
try {
  const file = join(dir, 'a.md'), cli = (...a) => spawnSync(process.execPath, [fileURLToPath(new URL('try-order.mjs', import.meta.url)), ...a], { encoding: 'utf8' })
  const code = (rows, ...a) => { writeFileSync(file, T(rows)); return cli(file, '--capacity', '4', ...a).status }
  same('exit 0, the choice holds', code(['C1 a | 40 to 50 | 2 | ', 'C2 b | 1 to 2 | 3 | ']), 0)
  same('exit 1, fragile', code(['C1 a | 4 to 12 | 3 | ', 'C2 b | 7 | 3 | ']), 1)
  same('exit 1, single figures only', code(['C1 a | 4 | 3 | ', 'C2 b | 7 | 3 | ']), 1)
  same('exit 1, obligation without effort', code(['C1 a | 40 to 50 | 2 | ', 'C2 b | must | ? | ']), 1)
  same('--json', JSON.parse(cli(file, '--capacity', '4', '--json').stdout).order.length, 1)
  same('exit 2, code used twice', code(['C1 a | 4 | 3 | ', 'C1 b | 7 | 3 | ']), 2)
  same('exit 2, no code', code(['a | 4 | 3 | ']), 2)
  same('exit 2, unknown need', code(['C1 a | 4 | 3 | C9']), 2)
  same('exit 2, nothing to compare', code(['C1 a | ? | 3 | ']), 2)
  writeFileSync(file, 'No table'); same('exit 2, no table', cli(file, '--capacity', '4').status, 2)
  same('exit 2, wrong use', [cli(), cli(file), cli(file, '--capacity', '0'), cli(join(dir, 'none.md'), '--capacity', '4'), cli(file, '--nope')].map((r) => r.status), [2, 2, 2, 2, 2])
  same('--help', cli('--help').status, 0)
} finally { rmSync(dir, { recursive: true, force: true }) }
console.log(failed ? `\n${failed} failed` : '\nAll good'); process.exitCode = failed ? 1 : 0
