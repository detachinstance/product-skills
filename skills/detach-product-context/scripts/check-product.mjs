#!/usr/bin/env node
// Points at the weak spots of a product.md, in French or English. Exit codes: 0 nothing, 1 remarks, 2 could not check.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const HELP = `Usage: node check-product.mjs <product.md> [options]
  --root <folder>      follow local links from this folder (default: the folder of the file)
  --months <number>    a source older than this is reported (default 12)
  --review <number>    an "Updated" date older than this is reported (default 6)
  --words <number>     longest page accepted (default 600)
  --today YYYY-MM-DD   compare dates with this day
  --json               result for a program
Exit codes: 0 nothing, 1 remarks, 2 could not check.`

// key: [English heading, French heading, English columns, French columns]
const SECTIONS = {
  product: ['Product', 'Produit'],
  users: ['Users', 'Utilisateurs'],
  words: ['Words', 'Mots', 'use|avoid|meaning', 'employer|éviter|sens'],
  goals: ['Goals', 'Objectifs'],
  measures: ['Measures', 'Mesures', 'measure|today|source', "mesure|aujourd'hui|source"],
  limits: ['Limits', 'Limites'],
  documents: ['Documents', 'Documents'],
}
const MONTHS = 'jan feb,fév,fev mar apr,avr may,mai jun,juin jul,juil aug,aoû,aou sep oct nov dec,déc'.split(' ').map((m) => m.split(','))
const MONTH = "january|february|march|april|may|june|july|august|september|october|november|december|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre"
// Longest forms first. Each one gives a day, a month, a quarter or a year.
const DATE = new RegExp(`(?<iso>\\d{4}-\\d{2}(?:-\\d{2})?)(?!\\d)|(?:(?<d>\\d{1,2})(?:er|st|nd|rd|th)?\\s+)?(?<![\\p{L}])(?<m>${MONTH})(?![\\p{L}])(?:\\s+(?<d2>\\d{1,2})(?!\\d))?(?:,?\\s+(?<y>\\d{4}))?|(?<![\\p{L}])[QT](?<q>[1-4])\\s+(?<qy>\\d{4})|(?<![\\d.,/-])(?<only>20\\d{2})(?![\\d/-])`, 'giu')
const MARK = /\[(known|assumed|missing|connue?s?|supposée?s?|manquante?s?)\s*(?::\s*((?:[^[\]]|\[[^\]]*\])*))?\]/gi
const EMPTY = /^(?:[-–—?.\s]*|tbd|tbc|n\/?a|unknown|inconnue?|à (?:définir|préciser|déterminer)|to be (?:defined|confirmed))$/i
const NOT_MEASURED = /not measured|non mesurée?|pas mesurée?/i
const SECRETS = [
  ['access key', /\b(?:sk|pk|rk)[-_](?:live|test|proj|ant)[-_][\w-]{10,}|\bgh[pousr]_\w{20,}|\bgithub_pat_\w{20,}|\bAKIA[0-9A-Z]{16}\b|\bxox[abprs]-[\w-]{10,}|\bAIza[\w-]{30,}|\bre_[A-Za-z0-9]{8,}_\w{8,}|\beyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]+/g],
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/g],
  ['password in a link', /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]+:[^\s/@]+@/gi],
  ['password or key', /(?:password|passwd|mot de passe|api[ _-]?key|clé (?:d['’])?(?:api|accès)|secret|token)\**\s*[:=]\s*(?!\s|\[)\S{4,}/gi],
]
const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g
const SHARED = /^(?:contact|hello|bonjour|info|support|help|aide|sales|press|presse|team|equipe)@/i
const PHONE = /(?<![\d.,])(?:\+\d{1,3}[ .-]?(?:\(0\)[ .-]?)?\d(?:[ .-]?\d){7,11}|0\d(?:[ .-]?\d{2}){4}|\(?0\d{2,4}\)?[ -]\d{3,4}[ -]?\d{3,4}|\(?\d{3}\)?[ -]\d{3}-\d{4})(?![\d])/g

const space = (s) => s.replace(/[\u00a0\u202f]/g, ' ').replace(/[‘’]/g, "'")
const blank = (s) => s.replace(/[^\n]/g, ' ')
const plain = (s) => s.replace(/[*_`]/g, '').trim()
const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(plain)
const isRow = (l) => /^\s*\|/.test(l), isRule = (l) => isRow(l) && /^[\s|:-]+$/.test(l) && l.includes('-')

// Months since year 0, taking the end of a period. No year: `at` is null.
export function dates(text) {
  return [...space(text).matchAll(DATE)].flatMap(({ 0: raw, groups: g }) => {
    if (g.iso) { const [y, m] = g.iso.split('-').map(Number); return m >= 1 && m <= 12 ? [{ raw, at: y * 12 + m - 1 }] : [] }
    if (g.q) return [{ raw, at: g.qy * 12 + g.q * 3 - 1 }]
    if (g.only) return [{ raw, at: g.only * 12 + 11 }]
    // "may" and "mars" are also ordinary words: without a day or a year they are not read as dates.
    if (!g.y && !g.d && /^(?:may|march|mars)$/i.test(g.m)) return []
    const m = MONTHS.findIndex((names) => names.some((n) => g.m.toLowerCase().startsWith(n)))
    return [{ raw: raw.trim(), at: g.y ? g.y * 12 + m : null }]
  })
}

export function check(source, { root = '.', months = 12, review = 6, words = 600, today = new Date() } = {}) {
  const raw = source.replace(/\r\n?/g, '\n'), remarks = []
  const text = raw.replace(/^---\n[\s\S]*?\n---(?=\n)/, blank).replace(/<!--[\s\S]*?-->/g, blank).replace(/^(```|~~~)[\s\S]*?^\1/gm, blank)
  const lines = text.split('\n').map(space), now = today.getFullYear() * 12 + today.getMonth()
  const add = (line, type, detail) => remarks.push({ line, type, detail: plain(detail).replace(/\s+/g, ' ').slice(0, 110) })

  const title = lines.findIndex((l) => /^#\s/.test(l))
  // The title gives the language, otherwise the headings do.
  const known = (F) => lines.filter((l) => Object.values(SECTIONS).some((x) => l.trim().toLowerCase() === `## ${x[F]}`.toLowerCase())).length
  const lang = /^#\s+produit\b/i.test(lines[title] ?? '') || (!/^#\s+product\b/i.test(lines[title] ?? '') && known(1) > known(0)) ? 'fr' : 'en'
  const F = lang === 'fr' ? 1 : 0
  if (!(F ? /^#\s+Produit ?: ?\S/ : /^#\s+Product: ?\S/).test(lines[title] ?? '')) add(title + 1 || 1, 'title', F ? 'expected "# Produit : <nom>"' : 'expected "# Product: <name>"')

  const up = lines.findIndex((l) => (F ? /^\W*mis à jour\W*:/i : /^\W*updated\W*:/i).test(l))
  if (up < 0) add(1, 'no date of update', F ? 'expected "Mis à jour : 4 mai 2027"' : 'expected "Updated: 4 May 2027"')
  else {
    const at = dates(lines[up])[0]?.at ?? null
    if (at === null) add(up + 1, 'date of update not understood', lines[up])
    else if (at > now) add(up + 1, 'date of update in the future', lines[up])
    else if (now - at > review) add(up + 1, 'page not reviewed', `${now - at} months since the last update`)
  }

  const seen = {}, noYear = [], old = (line, t) => {
    const all = dates(t), known = all.filter((d) => d.at !== null)
    if (all.length && !known.length) noYear.push(line)
    // Several dates in one source: the most recent one counts.
    const last = known.sort((a, b) => b.at - a.at)[0]
    if (last && now - last.at > months) add(line, 'old source', `${last.raw}: ${t}`)
  }
  let key = null, head = null, open = null
  const close = () => {
    if (!open) return
    const { line, text: t, key: k } = open, marks = [...t.matchAll(MARK)]
    open = null
    if (/:\s*$/.test(plain(t))) return
    if (!marks.length && ['product', 'users', 'goals', 'limits'].includes(k)) add(line, 'fact without a source', t)
    const claim = t.replace(MARK, ' ')
    if (k === 'goals') for (const d of dates(claim)) if (d.at !== null && d.at < now) add(line, 'date passed', `${d.raw}: ${claim}`)
  }
  lines.forEach((l, i) => {
    const line = i + 1, h = l.match(/^(#{2,6})\s+(.*?)\s*#*$/)
    for (const m of l.matchAll(MARK)) {
      if (EMPTY.test((m[2] ?? '').trim())) add(line, 'mark without source, test or person', m[0])
      else if (/^(?:known|connu)/i.test(m[1])) old(line, m[2])
    }
    if (h) {
      close(); head = null
      if (h[1].length > 2) return
      key = Object.keys(SECTIONS).find((k) => SECTIONS[k][F].toLowerCase() === h[2].toLowerCase()) ?? null
      if (!key) add(line, 'heading not in the format', h[2])
      else if (seen[key]) add(line, 'section written twice', h[2])
      if (key) seen[key] ??= { line, filled: false }
      return
    }
    if (!l.trim()) { close(); head = null; return }
    if (!key) return
    if (isRule(l)) return
    if (isRow(l)) {
      close()
      const row = cells(l)
      if (!head) {
        head = row.map((c) => c.toLowerCase())
        const want = SECTIONS[key][2 + F]
        if (want && head.join('|') !== want) add(line, 'columns not in the format', `${row.join(', ')}. Expected: ${want.replaceAll('|', ', ')}`)
        return
      }
      seen[key].filled = true
      if (key === 'measures') {
        const [name, value = '', from = ''] = row
        if (EMPTY.test(value)) add(line, 'measure without a value', name)
        if (EMPTY.test(from) && !l.match(MARK)) add(line, 'fact without a source', name)
        else if (!NOT_MEASURED.test(value)) old(line, from.replace(MARK, ' '))
      } else if (key === 'words' && EMPTY.test(row[2] ?? '')) add(line, 'word without a meaning', row[0])
      else if (key !== 'words' && key !== 'documents' && !l.match(MARK)) add(line, 'fact without a source', l)
      return
    }
    seen[key].filled = true
    if (/^\s*(?:[-*+]|\d+[.)])\s+/.test(l) || !open) { close(); open = { line, text: l, key } } else open.text += ` ${l.trim()}`
  })
  close()
  for (const [k, s] of Object.entries(seen)) if (!s.filled) add(s.line, 'section empty: leave it out', SECTIONS[k][F])
  if (noYear.length) add(noYear[0], 'source without a year', `lines ${[...new Set(noYear)].join(', ')}: the age cannot be told`)

  let web = 0
  text.split('\n').forEach((l, i) => {
    for (const m of l.matchAll(/\]\(\s*(?:<([^>]+)>|([^)\s]+))[^)]*\)/g)) {
      const to = m[1] ?? m[2]
      if (/^https?:/i.test(to)) { web++; continue }
      if (/^(?:#|mailto:|tel:)/i.test(to)) continue
      if (/^(?:file:|\/|~|[a-z]:[\\/])/i.test(to)) { add(i + 1, 'link that only works on one computer', to); continue }
      let path = to.replace(/[?#].*$/, '')
      try { path = decodeURIComponent(path) } catch { /* a stray % is part of the name */ }
      if (!existsSync(resolve(root, path))) add(i + 1, 'broken link', to)
    }
  })

  // Read on the raw text: a comment or a code block hides nothing from the readers of the repository. The value is never printed.
  raw.split('\n').forEach((l, i) => {
    const hidden = (s) => `${s.slice(0, 2)}…, ${s.length} characters`
    for (const [name, r] of SECRETS) for (const _ of l.matchAll(r)) add(i + 1, 'possible secret', name)
    for (const m of space(l).matchAll(EMAIL)) if (!SHARED.test(m[0]) && !/:\/\/[^\s]*$/.test(space(l).slice(0, m.index))) add(i + 1, 'possible personal detail', `e-mail address ${hidden(m[0])}`)
    for (const m of space(l).matchAll(PHONE)) add(i + 1, 'possible personal detail', `phone number ${hidden(m[0])}`)
  })

  const count = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length
  if (count > words) add(1, 'longer than one page', `${count} words, ${words} at most`)
  return { lang, words: count, web, remarks: remarks.sort((a, b) => a.line - b.line) }
}

if (process.argv[1]?.endsWith('check-product.mjs')) {
  const stop = (m) => { console.error(m); process.exit(2) }
  const s = { type: 'string' }, b = { type: 'boolean' }
  let o, files
  try { ({ values: o, positionals: files } = parseArgs({ allowPositionals: true, options: { root: s, months: s, review: s, words: s, today: s, json: b, help: { ...b, short: 'h' } } })) } catch (e) { stop(`${e.message}\n${HELP}`) }
  if (o.help) { console.log(HELP); process.exit(0) }
  if (files.length !== 1) stop(HELP)
  for (const k of ['months', 'review', 'words']) if (o[k] !== undefined) { if (!/^\d+$/.test(o[k])) stop(`--${k} expects a whole number, not "${o[k]}"`); o[k] = Number(o[k]) }
  if (o.today !== undefined) {
    const d = new Date(`${o.today}T12:00:00`)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.today) || Number.isNaN(d.getTime())) stop(`--today expects YYYY-MM-DD, not "${o.today}"`)
    o.today = d
  }
  if (o.root !== undefined && !existsSync(o.root)) stop(`This folder does not exist: ${o.root}`)
  let source
  try { source = readFileSync(files[0], 'utf8') } catch { stop(`Cannot read this file: ${files[0]}`) }
  if (!source.trim()) stop(`This file is empty: ${files[0]}`)
  const r = check(source, { ...o, root: o.root ?? dirname(resolve(files[0])) })
  if (o.json) console.log(JSON.stringify({ file: files[0], ...r }, null, 2))
  else {
    for (const x of r.remarks) console.log(`${files[0]}:${x.line}  ${x.type}: ${x.detail}`)
    console.log(`${files[0]}: ${r.words} words, remarks: ${r.remarks.length}${r.web ? `, web links not opened: ${r.web}` : ''}. This reads the form only: whether the facts are true, and whether a person is named, is yours to check.`)
  }
  process.exitCode = r.remarks.length ? 1 : 0
}
