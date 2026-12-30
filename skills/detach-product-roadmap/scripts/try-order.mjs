#!/usr/bin/env node
// Tries a choice under the low and high values of its own ranges. Exit codes: 0 the choice holds, 1 it is fragile, 2 could not run.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'

const HELP = `Usage: node try-order.mjs <file.md> --capacity 11      (or --capacity "9 to 12")
Reads the first Markdown table with an "Item", a "Gain" and an "Effort" column (French: Sujet, Gain, Charge).
  Item    starts with a short code: C1, C2...
  Gain    a number or a range, the same unit for all. "must" (French: "obligation") takes the item off the capacity first
  Effort  a number or a range, in the unit of the capacity
  Needs   optional: codes of the items that must come before (French: Dépend de)
Options: --json for a program. Exit codes: 0 the choice holds, 1 it is fragile, 2 could not run.`

const NUM = '\\d+(?:[.,]\\d+)?'
const RANGE = new RegExp(`^([^\\d]*)(${NUM})(?:\\s*(?:to|à|-|–)\\s*(${NUM}))?[^\\d]*$`, 'i')
const OPEN = /at least|or more|au moins|ou plus|minimum|>|\+/i
const MARK = /\[(?:known|assumed|missing|connue?s?|supposée?s?|manquante?s?)[^\]]*\]/gi
const num = (s) => Number(s.replace(',', '.'))

// "5 to 44 of 118 [assumed: …]" -> { low: 5, high: 44 }. null when it is not one number or one range.
export function range(cell) {
  const t = cell.replace(MARK, '').replace(/[*_`]/g, '').replace(/(\d)[\s\u00a0\u202f](?=\d{3}(?!\d))/g, '$1')
    .replace(new RegExp(`\\s(?:of|out of|sur)\\s+${NUM}`, 'gi'), '')
  const m = t.match(RANGE)
  if (!m || /-\s*$/.test(m[1])) return null
  const a = num(m[2]), b = m[3] ? num(m[3]) : a
  return { low: Math.min(a, b), high: Math.max(a, b), open: OPEN.test(t) }
}

export function read(text) {
  const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim())
  const lines = text.split(/\r?\n/)
  for (let i = 0; i < lines.length - 1; i++) {
    if (!/^\s*\|/.test(lines[i]) || !/^[\s|:-]+$/.test(lines[i + 1])) continue
    const head = cells(lines[i]), col = (r) => head.findIndex((h) => r.test(h.replace(/[*_]/g, '')))
    const [name, gain, effort, needs] = [/^(item|sujet)/i, /^gain/i, /^(effort|charge)/i, /^(needs|dépend)/i].map(col)
    if (name < 0 || gain < 0 || effort < 0) continue
    const items = []
    for (let j = i + 2; /^\s*\|/.test(lines[j] ?? ''); j++) {
      const c = cells(lines[j]), label = (c[name] ?? '').replace(/[*_]/g, ''), id = label.match(/^[A-Z]+\d+/i)?.[0].toUpperCase()
      if (!id) throw new Error(`Line ${j + 1}: "${label}" does not start with a code such as C1.`)
      if (items.some((x) => x.id === id)) throw new Error(`Line ${j + 1}: the code ${id} is used twice.`)
      const must = /^\W*(must|obligation)/i.test(c[gain] ?? '')
      items.push({ id, label, must, gain: must ? { low: 0, high: 0 } : range(c[gain] ?? ''), effort: range(c[effort] ?? ''), needs: ((c[needs] ?? '').toUpperCase().match(/\b[A-Z]+\d+\b/g) ?? []) })
    }
    for (const x of items) for (const n of x.needs) if (!items.some((y) => y.id === n)) throw new Error(`${x.id} needs ${n}, which is not in the table.`)
    return items
  }
  throw new Error('No table with the columns Item, Gain and Effort (Sujet, Gain, Charge).')
}

const mid = (r) => (r.low + r.high) / 2
const round = (n) => Math.round(n * 100) / 100

// Obligations first, then the best gain for the effort among the items that fit and whose needs are met.
// An item with no gain does not fill the space left, unless another one needs it.
// Known limit: it picks one item at a time and never goes back. An item useful only to open the way to another belongs in the same row.
function choose(items, capacity, value) {
  const musts = items.filter((x) => x.must), chosen = musts.map((x) => x.id)
  let left = capacity - musts.reduce((s, x) => s + value(x, 'effort'), 0)
  const short = left < 0
  const queue = items.filter((x) => !x.must && (value(x, 'gain') > 0 || items.some((y) => y.needs.includes(x.id)))).sort((a, b) => value(b, 'gain') / value(b, 'effort') - value(a, 'gain') / value(a, 'effort'))
  for (let x; (x = queue.find((y) => value(y, 'effort') <= left + 1e-9 && y.needs.every((n) => chosen.includes(n))));) {
    chosen.push(x.id); left -= value(x, 'effort'); queue.splice(queue.indexOf(x), 1)
  }
  return { chosen, left: round(left), short }
}

export function analyse(all, capacity) {
  const unusable = (x) => (!x.effort || !(x.effort.low > 0) ? 'effort' : !x.gain ? 'gain' : '')
  const skipped = all.filter(unusable).map((x) => ({ id: x.id, label: x.label, must: x.must, lacks: unusable(x) }))
  const items = all.filter((x) => !unusable(x))
  if (!items.some((x) => !x.must)) throw new Error('No item has both a gain and an effort that can be read: nothing to compare.')
  const base = choose(items, mid(capacity), (x, f) => mid(x[f]))
  const trials = []
  const attempt = (what, cap, value) => {
    const r = choose(items, cap, value)
    trials.push({ what, enters: r.chosen.filter((i) => !base.chosen.includes(i)), leaves: base.chosen.filter((i) => !r.chosen.includes(i)), short: r.short })
  }
  for (const x of items) for (const f of ['gain', 'effort']) if (x[f].low !== x[f].high) for (const end of ['low', 'high'])
    attempt(`${x.id} ${f} ${x[f][end]}`, mid(capacity), (y, g) => (y === x && g === f ? x[f][end] : mid(y[g])))
  if (capacity.low !== capacity.high) for (const end of ['low', 'high']) attempt(`capacity ${capacity[end]}`, capacity[end], (y, g) => mid(y[g]))
  if (items.some((x) => x.effort.low !== x.effort.high)) attempt('all efforts at their longest', mid(capacity), (y, g) => (g === 'effort' ? y.effort.high : mid(y.gain)))
  // Rank an item can take if every value moves freely inside its range.
  const compared = items.filter((x) => !x.must), worst = (x) => x.gain.low / x.effort.high, best = (x) => x.gain.high / x.effort.low
  const order = compared.map((x) => ({ id: x.id, label: x.label, ratio: round(mid(x.gain) / mid(x.effort)), chosen: base.chosen.includes(x.id),
    from: 1 + compared.filter((y) => y !== x && worst(y) > best(x)).length, to: compared.length - compared.filter((y) => y !== x && best(y) < worst(x)).length })).sort((a, b) => b.ratio - a.ratio)
  return { order, base, trials, skipped, single: compared.every((x) => x.gain.low === x.gain.high), open: items.flatMap((x) => ['gain', 'effort'].filter((f) => x[f].open).map((f) => `${x.id} ${f}`)) }
}

function main() {
  let args
  try { args = parseArgs({ allowPositionals: true, options: { capacity: { type: 'string' }, json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } }) } catch (e) { console.error(`${e.message}\n\n${HELP}`); return 2 }
  const { values: o, positionals: [file, ...rest] } = args
  if (o.help) { console.log(HELP); return 0 }
  const cap = range(o.capacity ?? '')
  if (!file || rest.length || !cap || !(cap.low > 0)) { console.error(`One file and a capacity above zero are needed.\n\n${HELP}`); return 2 }
  let all, r
  try { all = read(readFileSync(file, 'utf8')); r = analyse(all, cap) } catch (e) { console.error(e.message); return 2 }
  const changed = r.trials.filter((t) => t.enters.length || t.leaves.length || t.short)
  const code = changed.length || r.single || r.base.short || r.skipped.some((x) => x.must) ? 1 : 0
  if (o.json) { console.log(JSON.stringify({ ...r, changed }, null, 2)); return code }
  const musts = all.filter((x) => x.must && x.effort)
  console.log(`Middle values, capacity ${mid(cap)}${musts.length ? `, obligations first: ${musts.map((x) => x.id).join(', ')}` : ''}`)
  for (const x of r.order) console.log(`  ${x.chosen ? 'in ' : 'out'}  ${x.label}  (gain per effort ${x.ratio}, rank ${x.from === x.to ? x.from : `${x.from} to ${x.to}`} of ${r.order.length})`)
  console.log(r.base.short ? `  The obligations alone exceed the capacity by ${-r.base.left}.` : `  Left over: ${r.base.left}`)
  for (const x of r.skipped) console.log(`  not compared: ${x.label} (${x.lacks} missing or unreadable)${x.must ? '. It is an obligation: the capacity shown is too generous.' : ''}`)
  if (r.open.length) console.log(`  "At least" counted at its minimum: ${r.open.join(', ')}`)
  if (r.single) console.log('Every gain is a single figure: write ranges, or this trial cannot show how fragile the order is.')
  if (changed.length) {
    console.log(`\nThe choice changes in ${changed.length} of ${r.trials.length} trials:`)
    for (const t of changed) console.log(`  ${t.what}: ${[t.leaves.length && `${t.leaves.join(', ')} out`, t.enters.length && `${t.enters.join(', ')} in`, t.short && 'obligations exceed the capacity'].filter(Boolean).join('; ')}`)
  } else if (r.trials.length) console.log(`\nSame choice in all ${r.trials.length} trials, each moving one value to an end of its range.`)
  return code
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main()
