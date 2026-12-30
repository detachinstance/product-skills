#!/usr/bin/env node
// Compares the findings with the transcripts: quotes, places, speakers, counts of people, names left in.
// Exit codes: 0 nothing to correct, 1 something to correct, 2 could not check.
import { readFileSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const HELP = `Usage: node check-quotes.mjs <findings.md> --key <key.txt> [--json]
The key is a private text file, one line per source, paths relative to the key:
  P1 | interviews/first-call.txt | Speaker name as written in the transcript
  P1 | interviews/second-call.vtt | Speaker name        (cited as P1.2:14)
  P2 | notes/call.txt | notes                           (somebody's notes, not a transcript)
  hide | First name, Surname, Company                   (must not appear in the findings)
Exit codes: 0 nothing to correct, 1 something to correct, 2 could not check.`

const TIME = '\\d{1,2}:\\d{2}(?::\\d{2})?(?:[.,]\\d{1,3})?'
const LABEL = new RegExp(`^[\\s[(]*(${TIME})?[\\])\\s–-]*\\**([\\p{L}][^:[\\]()<>|]{0,50}?)\\**\\s*(?:[[(]?(${TIME})[\\])]?)?\\s*\\**\\s*:(?!\\d)\\**\\s*(.*)$`, 'u')
const LABEL_ALONE = new RegExp(`^\\s*\\**([\\p{L}][^:[\\]()<>|]{0,50}?)\\**\\s+[[(]?(${TIME})[\\])]?\\s*$`, 'u')
const LEADING_TIME = new RegExp(`^\\s*[[(]?(${TIME})[\\])]?\\s*`)
const seconds = (t) => t.split(/[.,]/)[0].split(':').reduce((n, x) => n * 60 + Number(x), 0)
const same = (s) => s.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim()
const fold = (s) => s.normalize('NFC').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae')
// Words, plus the signs that change a figure. Case, punctuation and kinds of apostrophe are not compared.
const words = (s) => [...s.replace(/\.{2,}|…/g, ' ').matchAll(/([\p{L}\p{N}\p{M}]+|[%€$£])([^\p{L}\p{N}\p{M}%€$£]*)/gu)].map((m) => ({ w: fold(m[1]), raw: m[1], stop: /[.!?]/.test(m[2]), ask: m[2].includes('?') }))

export function readSource(text, wanted = []) {
  const lines = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n')
  const known = new Set(wanted.map(same)), seen = {}
  const label = (l) => {
    const v = l.match(/^\s*<v(?:\.[^\s>]+)?\s+([^>]+)>(.*)$/)
    if (v) return { name: v[1], rest: v[2], sure: true }
    const a = l.match(LABEL_ALONE)
    if (a) return { name: a[1], time: a[2], rest: '' }
    const m = l.match(LABEL)
    if (m) return { name: m[2], time: m[1] ?? m[3], rest: m[4] }
    return known.has(same(l.replace(/\*/g, ''))) ? { name: l.replace(/\*/g, ''), rest: '' } : null
  }
  for (const l of lines) { const x = label(l); if (x) seen[same(x.name)] = (seen[same(x.name)] ?? 0) + (x.sure ? 2 : 1) }
  const tokens = [], speakers = new Map()
  let speaker = null, turn = 0, time = null
  lines.forEach((l, i) => {
    if (/^WEBVTT/.test(l) || (/^\s*\d+\s*$/.test(l) && lines[i + 1]?.includes('-->'))) return
    if (l.includes('-->')) { time = seconds(l.match(new RegExp(TIME))?.[0] ?? '0'); return }
    const x = label(l), k = x && same(x.name)
    let said = l
    // Two occurrences make a speaker; one alone may be an ordinary sentence with a colon.
    if (x && (known.has(k) || seen[k] > 1)) {
      if (k !== speaker) { speaker = k; turn++; speakers.set(k, x.name.trim()) }
      if (x.time) time = seconds(x.time)
      said = x.rest
    } else { const t = l.match(LEADING_TIME); if (t) { time = seconds(t[1]); said = l.slice(t[0].length) } }
    for (const t of words(said.replace(/<[^>]*>/g, '').replace(/\[[^\]]*\]/g, ' '))) tokens.push({ ...t, line: i + 1, speaker, turn, time })
  })
  return { tokens, speakers }
}

// A quote becomes words, cuts "[…]" and replacements "[a colleague]".
function pattern(quote) {
  const items = quote.split(/(\[[^\]]*\]|\(\s*(?:…|\.{3})\s*\))/).flatMap((p, i) => (i % 2 ? [/^[[(]\s*(?:…|\.{3})?\s*[\])]$/.test(p) ? { cut: true } : { swap: p }] : words(p)))
  const open = !!items[0]?.cut, close = !!items.at(-1)?.cut
  return { items: items.slice(open ? 1 : 0, close && items.length > 1 ? -1 : undefined), open, close }
}
function matchAt(tokens, start, items) {
  const go = (i, j) => {
    if (j === items.length) return { end: i, gaps: [] }
    const it = items[j]
    if (it.w) return tokens[i]?.w === it.w ? go(i + 1, j + 1) : null
    for (let n = it.cut ? 1 : 0; n <= (it.cut ? 400 : 8) && i + n <= tokens.length; n++) {
      if (j + 1 < items.length && items[j + 1].w && tokens[i + n]?.w !== items[j + 1].w) continue
      const r = go(i + n, j + 1)
      if (r) return { end: r.end, gaps: [{ ...it, text: say(tokens, i, i + n) }, ...r.gaps] }
    }
    return null
  }
  return go(start, 0)
}
const say = (t, a, b) => t.slice(a, b).map((x) => x.raw).join(' ')
function find(tokens, items) {
  const out = []
  if (items.some((x) => x.w)) for (let i = 0; i < tokens.length; i++) { const r = matchAt(tokens, i, items); if (r && r.end > i) out.push({ start: i, ...r }) }
  return out
}
function closest(tokens, items) {
  let best = [0, 0]
  for (let i = 0; i < tokens.length; i++) { let n = 0; while (items[n]?.w && tokens[i + n]?.w === items[n].w) n++; if (n > best[0]) best = [n, i] }
  const [n, i] = best
  return n < 2 ? 'no passage begins this way' : `same words up to "${say(tokens, Math.max(i, i + n - 5), i + n)}", then line ${tokens[i + n - 1].line} says "${say(tokens, i + n, i + n + 6)}"`
}

export function readKey(text, read) {
  const people = new Map(), hidden = new Set(), files = []
  text.replace(/^\uFEFF/, '').split(/\r?\n/).forEach((l, i) => {
    if (!l.trim() || l.trim().startsWith('#')) return
    const [code, path, name = ''] = l.split('|').map((s) => s.trim())
    if (/^hide$/i.test(code)) { (path ?? '').split(',').map((s) => s.trim()).filter(Boolean).forEach((s) => hidden.add(s)); return }
    if (!/^P\d+$/.test(code) || !path) throw new Error(`Key, line ${i + 1}: expected "P1 | file | speaker" or "hide | names"`)
    const notes = /^notes$/i.test(name)
    if (!people.has(code)) people.set(code, [])
    people.get(code).push({ path, name, notes })
    files.push(path)
    if (!notes) name.split(/\s+/).filter((w) => /^\p{Lu}[\p{L}\p{M}'’-]{2,}$/u.test(w)).forEach((w) => hidden.add(w))
  })
  if (!people.size) throw new Error('The key names no person')
  for (const s of [...people.values()].flat()) {
    const names = [...people.values()].flat().filter((x) => x.path === s.path && !x.notes && x.name).map((x) => x.name)
    Object.assign(s, readSource(read(s.path), names))
    if (!s.tokens.length) throw new Error(`No text found in ${s.path}`)
  }
  return { people, hidden, files }
}

const PLACE = /(?<![\p{L}\p{N}])(P\d+)(?:\.(\d+))?(?::(\d+)(?:[-–](\d+))?|@(\d[\d:]*\d))/gu
const QUOTE = /«([^»]*)»|“([^”]*)”|"([^"]*)"/g
const KIND = [['did', /^(?:did|a fait)$/], ['thinks', /^(?:thinks|pense)$/], ['would', /^(?:would|ferait)$/], ['relays', /^(?:relays|rapporte)$/]]
const SIDE = [['for', /^(?:for|pour)$/], ['against', /^(?:against|contre)$/], ['both', /^(?:both|les deux)$/], ['silent', /^(?:not raised|non abordé)$/]]
const which = (list, s) => list.find(([, r]) => r.test(same(s)))?.[0]

export function check(source, { people, hidden, files }) {
  const faults = [], notes = []
  const add = (to, line, type, detail) => to.push({ line, type, detail: detail.replace(/\s+/g, ' ').trim() })
  const lines = source.replace(/\r\n?/g, '\n').replace(/[\u00a0\u202f]/g, ' ').split('\n')
  const total = people.size, cited = new Set(), findings = []
  let f = null, side = null, quotes = 0

  const quoteAt = (line, quote, p, text) => {
    quotes++
    const [, code, nth, from, to, at] = p, src = people.get(code)?.[(nth ?? 1) - 1]
    if (!src) return add(faults, line, 'unknown place', p[0])
    const { items, open, close } = pattern(quote), short = `"${quote.trim().slice(0, 60)}"`
    const hits = find(src.tokens, items), T = src.tokens
    if (!hits.length) {
      for (const [c, list] of people) for (const [i, s] of list.entries()) { const h = find(s.tokens, items)[0]; if (h) return add(faults, line, 'quote from another source', `${short} is at ${c}${i ? `.${i + 1}` : ''}:${s.tokens[h.start].line}, not in ${p[0]}`) }
      return add(faults, line, 'quote not found word for word', `${short}: ${closest(T, items)}`)
    }
    const mine = (h) => src.notes || !src.name || T.slice(h.start, h.end).every((t) => t.speaker === same(src.name))
    const placed = (h) => { const a = T[h.start], b = T[h.end - 1]; return at ? a.time === seconds(at) : Number(from) <= b.line && Number(to ?? from) >= a.line }
    const hit = hits.find((h) => mine(h) && placed(h)) ?? hits.find(mine) ?? hits.find(placed) ?? hits[0]
    const a = T[hit.start], b = T[hit.end - 1]
    if (a.turn !== b.turn) add(faults, line, 'quote joins two turns', `${short}: lines ${a.line} to ${b.line}`)
    // The interviewer's words may be cited, if the line says that it is the question.
    else if (!mine(hit) && !/(?<!\p{L})questions?(?!\p{L})/iu.test(text.replace(QUOTE, ' '))) add(faults, line, 'said by somebody else', `${short}: ${src.speakers.get(a.speaker) ? 'another speaker' : 'outside any turn'}, line ${a.line}`)
    if (!placed(hit)) add(faults, line, 'wrong place', `${short} is at line ${a.line}${at ? `, time ${a.time ?? 'unknown'} s` : ''}, not ${p[0]}`)
    if (src.notes && !/\bnotes?\b/i.test(text.replace(QUOTE, ' '))) add(faults, line, 'notes quoted as speech', `${short}: write "notes" on this line, these may not be the person's words`)
    for (const g of hit.gaps) add(notes, line, g.cut ? 'cut' : 'replaced', g.cut ? `${short} leaves out "${g.text}"` : `${g.swap} stands for "${g.text || 'nothing in the source'}"`)
    let i = hit.start; while (i > 0 && T[i - 1].turn === a.turn && !T[i - 1].stop && hit.start - i < 12) i--
    if (!open && i < hit.start) add(notes, line, 'starts inside a sentence', `${short} comes after "${say(T, i, hit.start)}"`)
    let j = hit.end; while (j < T.length && T[j].turn === a.turn && !T[j - 1].stop && j - hit.end < 12) j++
    if (!close && j > hit.end) add(notes, line, 'stops inside a sentence', `${short} goes on with "${say(T, hit.end, j)}"`)
    if (b.ask && mine(hit) && !quote.includes('?')) add(notes, line, 'question in the source', short)
  }

  lines.forEach((l, i) => {
    const n = i + 1, head = l.match(/^(#{1,6})\s+(.*)/)
    if (head) { side = null; const m = head[2].match(/^(F\d+)\b/); if (m) findings.push(f = { id: m[1], line: n, sides: {}, proof: [] }); else if (head[1].length <= 3) f = null }
    const places = [...l.matchAll(PLACE)], found = [...l.matchAll(QUOTE)]
    if ((l.match(/«/g) ?? []).length !== (l.match(/»/g) ?? []).length || (l.match(/"/g) ?? []).length % 2) add(faults, n, 'quote not closed on its line', l.slice(0, 80))
    for (const p of places) { cited.add(p[1]); if (!people.get(p[1])?.[(p[2] ?? 1) - 1] && !found.length) add(faults, n, 'unknown place', p[0]) }
    for (const [k, q] of found.entries()) {
      const text = q[1] ?? q[2] ?? q[3], after = q.index + q[0].length, next = found[k + 1]?.index ?? l.length
      const p = places.find((x) => x.index >= after && x.index < next) ?? places.filter((x) => x.index < q.index).at(-1)
      if (p) quoteAt(n, text, p, l)
      else if (words(text).length > 3) add(faults, n, 'quote without a place', `"${text.trim().slice(0, 60)}"`)
    }
    const bare = l.replace(QUOTE, ' ')
    if (/\d\s?%/.test(bare)) add(notes, n, 'percentage', `${total} people met: give the count instead`)
    if (!f) return
    const s = l.match(/^\W*(for|against|both|not raised|pour|contre|les deux|non abordé)\W*:\W*(\d+)\s*(?:of|sur)\s*(\d+)\s*(?:\(([^)]*)\))?/i)
    if (s) {
      side = which(SIDE, s[1])
      const list = [...new Set((s[4] ?? '').match(/P\d+/g) ?? [])]
      if (f.sides[side]) add(faults, n, 'side given twice', `${f.id}, ${s[1]}`)
      f.sides[side] = list
      if (list.length !== Number(s[2])) add(faults, n, 'count differs from the list', `${f.id}, ${s[1]}: ${s[2]} announced, ${list.length} named`)
      if (Number(s[3]) !== total) add(faults, n, 'wrong total', `${f.id}: ${s[3]} written, ${total} people in the key`)
      for (const c of list) if (!people.has(c)) add(faults, n, 'unknown person', c)
    } else if (/^\s*[-*+]\s/.test(l) && places.length) {
      const word = l.slice(places[0].index + places[0][0].length).match(/^[\s*,`]*([\p{L} ]+)/u)?.[1] ?? '', kind = which(KIND, word)
      if (same(word) === 'question') return
      if (!kind) add(faults, n, 'kind missing', `${places[0][0]}: did, thinks, would or relays (a fait, pense, ferait, rapporte)`)
      f.proof.push({ line: n, code: places[0][1], side, kind })
    }
  })

  for (const x of findings) {
    const listed = Object.entries(x.sides).flatMap(([s, l]) => l.map((c) => [c, s]))
    if (!x.sides.for && !x.sides.both) { add(faults, x.line, 'count missing', `${x.id}: "**For**: 2 of ${total} (P1, P4)"`); continue }
    const codes = listed.map(([c]) => c)
    for (const c of new Set(codes.filter((c, i) => codes.indexOf(c) !== i))) add(faults, x.line, 'person on two sides', `${x.id}: ${c}`)
    for (const c of people.keys()) if (!codes.includes(c)) add(faults, x.line, 'person not placed', `${x.id}: ${c}`)
    for (const [c, s] of listed) {
      const own = x.proof.filter((p) => p.code === c && p.side === s)
      if (s !== 'silent' && !own.length) add(faults, x.line, 'counted without proof', `${x.id}: ${c} has no line under this side`)
      else if (s === 'both' && own.length < 2) add(faults, x.line, 'both sides need two proofs', `${x.id}: ${c}`)
      else if (s !== 'silent' && own.every((p) => p.kind === 'relays')) add(faults, x.line, 'counted on hearsay', `${x.id}: ${c} only speaks for others`)
    }
    for (const p of x.proof) if (!x.sides[p.side]?.includes(p.code)) add(faults, p.line, 'proof not counted', `${x.id}: ${p.code} is not listed on this side`)
    const kinds = new Set(x.proof.filter((p) => p.side === 'for').map((p) => p.kind))
    if (kinds.has('did') && kinds.has('would')) add(faults, x.line, 'acts and promises counted together', `${x.id}: make two findings`)
  }
  if (!findings.length) add(faults, 1, 'no finding recognised', 'expected headings such as "### F1. Title"')
  for (const c of people.keys()) if (!cited.has(c)) add(notes, 1, 'never cited', c)

  lines.forEach((l, i) => {
    for (const h of hidden) if (new RegExp(`(?<![\\p{L}\\p{N}])${h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u').test(l)) add(faults, i + 1, 'name to hide', h)
    for (const p of new Set(files)) if (l.includes(basename(p))) add(faults, i + 1, 'source file named', 'its name may identify the person')
    if (/[\w.+-]+@[\w-]+\.\w{2,}/.test(l)) add(faults, i + 1, 'e-mail address', 'remove it')
    if (/(?<![\d.])(?:\+\d|0\d)(?:[ .-]?\d){8,}/.test(l)) add(faults, i + 1, 'phone number', 'remove it')
  })
  const byLine = (a, b) => a.line - b.line
  return { people: total, findings: findings.length, quotes, faults: faults.sort(byLine), notes: notes.sort(byLine) }
}

if (process.argv[1]?.endsWith('check-quotes.mjs')) {
  const stop = (m) => { console.error(m); process.exit(2) }
  let o, args
  try { ({ values: o, positionals: args } = parseArgs({ allowPositionals: true, options: { key: { type: 'string' }, json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } })) } catch (e) { stop(`${e.message}\n${HELP}`) }
  if (o.help) { console.log(HELP); process.exit(0) }
  if (args.length !== 1 || !o.key) stop(HELP)
  const read = (p) => { let t; try { t = readFileSync(p, 'utf8') } catch { stop(`Cannot read this file: ${p}`) } if (t.includes('\0')) stop(`Not a text file, convert it first: ${p}`); return t }
  let key
  const text = read(args[0]), keyText = read(o.key)
  if (!text.trim()) stop(`This file is empty: ${args[0]}`)
  try { key = readKey(keyText, (p) => read(resolve(dirname(o.key), p))) } catch (e) { stop(e.message) }
  for (const [c, list] of key.people) for (const s of list) if (!s.notes && s.name && !s.speakers.has(same(s.name))) stop(`${c}: no speaker "${s.name}" in ${s.path}. Found: ${[...s.speakers.values()].join(', ') || 'none'}`)
  const r = check(text, key)
  if (o.json) console.log(JSON.stringify(r, null, 2))
  else {
    for (const x of r.faults) console.log(`✗ ${args[0]}:${x.line}  ${x.type}: ${x.detail}`)
    for (const x of r.notes) console.log(`· ${args[0]}:${x.line}  ${x.type}: ${x.detail}`)
    for (const [c, list] of key.people) for (const s of list) if (!s.notes && !s.name) console.log(`· ${c}: no speaker given in the key, so who said it was not checked`)
    console.log(`${r.people} people, ${r.findings} findings, ${r.quotes} quotes compared. To correct: ${r.faults.length}. To read: ${r.notes.length}. This does not tell whether a quote supports its finding.`)
  }
  process.exitCode = r.faults.length ? 1 : 0
}
