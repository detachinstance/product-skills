#!/usr/bin/env node
// Points at the gaps of a comparison, in French or English. Exit codes: 0 nothing, 1 remarks, 2 could not check.
import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

const HELP = `Usage: node check-comparison.mjs <file.md> [more files] [options]
  --days 90          age from which a source is to be read again
  --on 2027-05-04    count the age on this day instead of today
  --json             result for a program
Exit codes: 0 nothing, 1 remarks, 2 could not check.`

const SECTIONS = {
  'Decision / Décision attendue': /decision|décision/,
  'Comparison / Comparaison': /^(?:\d+[.)]\s*)?(?:comparison|comparaison)/,
  'Where others are better / Là où les autres sont meilleurs': /others are better|autres sont meilleurs|meilleurs que nous/,
  'Sources / Sources': /^(?:\d+[.)]\s*)?sources/,
}
const MARK = /\[(known|assumed|missing|connue?s?|supposée?s?|manquante?s?)\s*(?::\s*([^\]]*))?\]/gi
const NOBODY = /^[-–—?.\s]*$|^(?:tbd|tbc|n\/?a|unknown|inconnue?|à (?:définir|préciser|compléter|vérifier))$/i
const KIND = /^(?:company|seen|customers|third party|ours|entreprise|constaté|clients|tiers|chez nous)$/i
const MONEY = /(?:[€$£]|\b(?:EUR|USD|GBP|CHF|CAD)\b)\s?(\d[\d., ]*)|(\d[\d., ]*)\s?(?:[€$£]|(?:EUR|USD|GBP|CHF|CAD)\b)/g
const PERIOD = /month|year|annual|week|\bday|hour|once|one-off|\bper\b|\/\s?\p{L}|mois|\bans?\b|annuel|année|semaine|jour|heure|fois|\bpar\b/iu
const TAX = /\btax(?:es)?\b|\bVAT\b|\bHT\b|\bTTC\b|\bTVA\b/i
const MONTHS = ['january|janvier', 'february|février', 'march|mars', 'april|avril', 'may|mai', 'june|juin', 'july|juillet', 'august|août', 'september|septembre', 'october|octobre', 'november|novembre', 'december|décembre'].map((m) => new RegExp(`^(?:${m})$`, 'i'))

const blank = (s) => s.replace(/[^\n]/g, ' ')
const clean = (t) => t.replace(/\r\n?/g, '\n').replace(/<!--[\s\S]*?-->/g, blank).replace(/^(```|~~~)[\s\S]*?^\1/gm, blank)
  .replace(/!?\[([^[\]\n]*)\]\(([^)\n]*)\)/g, '$1 $2').replace(/`/g, '').replace(/[\u00a0\u202f]/g, ' ')
const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.replace(/\*\*|__/g, '').trim())
const isRow = (l) => /^\s*\|/.test(l), isRule = (l) => /^[\s|:-]+$/.test(l) && l.includes('-')

// Days since 1970, or null. Only forms that cannot be misread: 2027-05-04, 4 May 2027, May 4, 2027, 1er mai 2027.
export function day(s) {
  let y, m, d, x
  if ((x = s.match(/^(\d{4})-(\d\d)-(\d\d)$/))) [y, m, d] = [+x[1], +x[2], +x[3]]
  else if ((x = s.match(/^(\d{1,2})(?:er)? (\p{L}+) (\d{4})$/u))) [y, m, d] = [+x[3], MONTHS.findIndex((r) => r.test(x[2])) + 1, +x[1]]
  else if ((x = s.match(/^(\p{L}+) (\d{1,2}), (\d{4})$/u))) [y, m, d] = [+x[3], MONTHS.findIndex((r) => r.test(x[1])) + 1, +x[2]]
  else return null
  const t = new Date(Date.UTC(y, m - 1, d))
  return m > 0 && t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? t / 864e5 : null
}

export function check(source, { days = 90, on } = {}) {
  const now = new Date(), today = on ? day(on) : Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5
  const lines = clean(source).split('\n'), remarks = [], tables = { comparison: [], sources: [] }, found = new Set()
  const add = (line, type, detail) => remarks.push({ line, type, detail: String(detail).replace(/\s+/g, ' ').slice(0, 110) })

  let where = null, head = null
  lines.forEach((l, i) => {
    const h = l.match(/^(#{1,6})\s+(.*)/)
    if (h && h[1].length <= 2) {
      const title = h[2].toLowerCase().trim()
      where = null
      if (h[1].length === 2) for (const [name, r] of Object.entries(SECTIONS)) if (r.test(title)) { found.add(name); where ??= name.startsWith('Comparison') ? 'comparison' : name.startsWith('Sources') ? 'sources' : null }
    }
    if (!isRow(l)) { head = null; return }
    if (isRule(l)) return
    if (!head) { head = cells(l); return }
    if (where) tables[where].push({ line: i + 1, head, row: cells(l) })
  })
  for (const name of Object.keys(SECTIONS)) if (!found.has(name)) add(1, 'section missing', name)
  if (!tables.comparison.length) add(1, 'no comparison table', 'nothing to check under "Comparison"')
  if (!tables.sources.length) add(1, 'no table of sources', 'nothing to check under "Sources"')

  // Sources: a number, a place, a kind, a date that can be read.
  const sources = new Map(), cited = new Set()
  for (const { line, head, row } of tables.sources) {
    const col = (r) => row[head.findIndex((c) => r.test(c))] ?? ''
    const id = row[0].toUpperCase()
    if (!/^S\d+$/.test(id)) { add(line, 'source without a number', row[0] || '(empty)'); continue }
    if (sources.has(id)) add(line, 'source number used twice', id)
    const place = col(/^(?:where|où)/i), kind = col(/^(?:kind|nature)/i), date = col(/^(?:read on|lue? le|consultée? le)/i)
    sources.set(id, { line, date, unread: /not opened|non ouverte/i.test(row.join(' ')) })
    if (NOBODY.test(place)) add(line, 'source without a place', id)
    else if (/^(?:company|entreprise)$/i.test(kind) && !/https?:\/\/|\w\.\p{L}{2,}/u.test(place)) add(line, 'company source without an address', `${id}: ${place}`)
    if (!KIND.test(kind)) add(line, 'kind of source not recognised', `${id}: ${kind || '(empty)'}`)
    const d = day(date)
    if (d === null) add(line, 'date missing or unclear', `${id}: ${date || '(empty)'}. Write 2027-05-04 or 4 May 2027`)
    else if (d > today) add(line, 'date in the future', `${id}: ${date}`)
    else sources.get(id).age = today - d
  }

  // Every mark of the document says something, and every number exists.
  lines.forEach((l, i) => {
    for (const m of l.matchAll(MARK)) {
      if (NOBODY.test((m[2] ?? '').trim())) add(i + 1, 'mark without source, test or place searched', m[0])
      for (const [id] of (m[2] ?? '').toUpperCase().matchAll(/\bS\d+\b/g)) { cited.add(id); const s = sources.get(id); if (!s) add(i + 1, 'source not in the list', id); else if (s.unread && /^(?:known|connu)/i.test(m[1])) add(i + 1, 'known from a page that was not opened', id) }
    }
  })
  for (const [id, s] of sources) {
    if (!cited.has(id)) add(s.line, 'source never used', id)
    if (s.age > days) add(s.line, 'source to read again', `${id}: read ${s.age} days ago`)
  }

  // Comparison: every cell after the first is proved, assumed or said to be missing.
  for (const { line, head, row } of tables.comparison) for (let i = 1; i < head.length; i++) {
    if (/^(?:why|need|pourquoi|besoin)/i.test(head[i])) continue
    const cell = row[i] ?? '', at = `${row[0]} / ${head[i]}`, marks = [...cell.matchAll(MARK)], value = cell.replace(MARK, '').trim()
    const known = marks.filter((m) => /^(?:known|connu)/i.test(m[1]))
    if (!marks.length && !/^(?:does not apply|not applicable|sans objet)/i.test(cell)) add(line, NOBODY.test(cell) ? 'empty cell' : 'cell without a mark', `${at}: ${cell}`)
    if (known.some((m) => m[2]?.trim() && !/\bS\d+\b/i.test(m[2]))) add(line, 'known, without a number of the list', at)
    if (marks.length && !known.length && /^(?:no|none|non|aucune?|✗|❌)[.\s]*$/i.test(value)) add(line, '"no" without proof', at)
    const paid = [...value.matchAll(MONEY)].some((m) => /[1-9]/.test(m[1] ?? m[2]))
    if (paid && !PERIOD.test(value)) add(line, 'price without a period', `${at}: ${value}`)
    if (paid && !TAX.test(value)) add(line, 'price that says nothing about tax', `${at}: ${value}`)
  }
  return { sources: sources.size, cells: tables.comparison.reduce((n, r) => n + r.head.length - 1, 0), remarks: remarks.sort((a, b) => a.line - b.line) }
}

if (process.argv[1]?.endsWith('check-comparison.mjs')) {
  const stop = (m) => { console.error(m); process.exit(2) }
  let o, files
  try { ({ values: o, positionals: files } = parseArgs({ allowPositionals: true, options: { days: { type: 'string', default: '90' }, on: { type: 'string' }, json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } })) } catch (e) { stop(`${e.message}\n${HELP}`) }
  if (o.help) { console.log(HELP); process.exit(0) }
  if (!files.length || !/^\d+$/.test(o.days) || (o.on && day(o.on) === null)) stop(HELP)
  const results = files.map((file) => {
    let source
    try { source = readFileSync(file, 'utf8') } catch { stop(`Cannot read this file: ${file}`) }
    if (!source.trim()) stop(`This file is empty: ${file}`)
    return { file, ...check(source, { days: +o.days, on: o.on }) }
  })
  if (o.json) console.log(JSON.stringify(results, null, 2))
  else for (const r of results) {
    for (const x of r.remarks) console.log(`${r.file}:${x.line}  ${x.type}: ${x.detail}`)
    console.log(`${r.file}: cells: ${r.cells}, sources: ${r.sources}, remarks: ${r.remarks.length}. This does not open the sources: whether they say it is yours to check.`)
  }
  process.exitCode = results.some((r) => r.remarks.length) ? 1 : 0
}
