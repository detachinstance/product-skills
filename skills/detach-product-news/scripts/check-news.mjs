#!/usr/bin/env node
// Compares release notes with their working table, and with Git if asked. Reads only. Exit codes: 0 nothing, 1 remarks, 2 could not check.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

const HELP = `Usage: node check-news.mjs <file.md> [options]
  --range v1..v2     every commit or merged pull request between two versions must be in the table
  --repo <folder>    the Git project (default: current folder)
  --text "<heading>" print one text without its [from: ...] marks, and nothing else
  --json             result for a program
Exit codes: 0 nothing, 1 remarks, 2 could not check.`

const LIMITS = [[/app ?store/i, 4000], [/google ?play|play ?store/i, 500]], STORE = /app ?store|google ?play|play ?store/i
const FROM = /[ \t\u00a0]*\[(?:from|tirée?s? de)[\s\u00a0]*:[\s\u00a0]*([^\]]*)\]/gi
const REF = /#\d+|\b[A-Z][A-Z0-9]+-\d+\b|\b(?=[0-9a-f]*\d)[0-9a-f]{7,40}\b/g
const TEAM = /\[(?:known|assumed|missing|connue?s?|supposée?s?|manquante?s?)[^\]]*\]|(?<![\p{L}\p{N}])(?:#\d{2,}|TODO|TBD|feature flags?|refactor\p{L}*|pull requests?|endpoints?)(?![\p{L}\p{N}])/giu
const refs = (s) => s.match(REF) ?? []
const same = (a, b) => a === b || (/^[0-9a-f]{7,}$/.test(a) && /^[0-9a-f]{7,}$/.test(b) && (a.startsWith(b) || b.startsWith(a)))
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim())
export const clean = (s) => s.replace(FROM, '').trim()
export const size = (s) => [...clean(s)].length

export function parse(source) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n'), rows = [], texts = []
  let head = null, open = null
  lines.forEach((l, i) => {
    const h = l.match(/^##\s+(.*)/)
    if (h) {
      const own = h[1].match(/\(limite?[\s\u00a0]*:?[\s\u00a0]*(\d+)[^)]*\)/i)
      const title = h[1].replace(/\s*\(limite?[^)]*\)/i, '').trim()
      texts.push(open = { title, line: i + 1, limit: own ? +own[1] : LIMITS.find(([r]) => r.test(title))?.[1], body: [] })
      return
    }
    if (/^\s*\|/.test(l)) {
      const c = cells(l), low = c.map((x) => x.toLowerCase())
      if (low.some((x) => /^r[eé]f/.test(x)) && low.some((x) => /^d[eé]cision/.test(x))) {
        const at = (r) => low.findIndex((x) => r.test(x))
        head = { ref: at(/^r[eé]f/), decision: at(/^d[eé]cision/), who: at(/^(available|disponible)/), proof: at(/^(proof|preuve)/) }
        if (open && !open.body.join('').trim()) { texts.pop(); open = null }
        return
      }
      if (head) {
        if (!/^[\s|:-]+$/.test(l)) rows.push({ line: i + 1, refs: refs(c[head.ref] ?? ''), decision: (c[head.decision] ?? '').toLowerCase(), who: c[head.who] ?? '', proof: c[head.proof] ?? '' })
        return
      }
    } else head = null
    open?.body.push(l)
  })
  return { rows, texts: texts.map((t) => ({ ...t, body: t.body.join('\n') })).filter((t) => t.body.trim()) }
}

export function check(source, commits = []) {
  const { rows, texts } = parse(source), remarks = []
  const add = (line, type, detail) => remarks.push({ line, type, detail })
  const row = (ref) => rows.find((r) => r.refs.some((x) => same(x, ref)))
  const announced = (r) => /^(announce|annonc)/.test(r.decision)
  const told = []
  for (const r of rows) {
    if (!r.refs.length) add(r.line, 'line without a reference', 'expected #12, ABC-12 or a commit')
    if (announced(r) && /\[(missing|manquant)/i.test(r.proof + r.who)) add(r.line, 'announced while something is still missing', r.refs.join(', '))
    if (!/^(announce|annonc|wait|attend|leave|[eé]cart)/.test(r.decision)) add(r.line, 'decision not recognised', r.decision || 'empty')
    if (announced(r) && (!/\[(known|connu)[^\]:]*:\s*[^\]\s]/i.test(r.proof.replace(/\u00a0/g, ' ')) || /^[-–—?]*$/.test(r.who))) add(r.line, 'announced without proof that it is available, or for whom', r.refs.join(', '))
  }
  for (const t of texts) {
    if (t.limit && size(t.body) > t.limit) add(t.line, 'too long', `${t.title}: ${size(t.body)} characters, limit ${t.limit}`)
    for (const m of clean(t.body).matchAll(TEAM)) add(t.line, 'team word in a public text', `${t.title}: ${m[0]}`)
    if (STORE.test(t.title) && /\*\*|\]\(|^#+ /m.test(clean(t.body))) add(t.line, 'formatting that a store shows as it is', t.title)
    if (!refs([...t.body.matchAll(FROM)].map((m) => m[1]).join(' ')).length) add(t.line, 'text tied to no change', t.title)
    let line = t.line + 1
    // Paragraphs and list items that open with bold are announcements in their own right.
    for (const l of t.body.split('\n')) {
      const from = [...l.matchAll(FROM)].flatMap((m) => refs(m[1]))
      if (/^\s*(?:[-*]\s+|\d+[.)]\s+)?\*\*/.test(l) && !from.length) add(line, 'paragraph tied to no change', l.trim().slice(0, 80))
      for (const f of from) {
        told.push(f)
        const r = row(f)
        if (!r) add(line, 'change absent from the table', f)
        else if (!announced(r)) add(line, 'announced although the table says otherwise', `${f}: ${r.decision}`)
      }
      line++
    }
  }
  for (const r of rows.filter(announced)) if (r.refs.length && !r.refs.some((x) => told.some((y) => same(x, y)))) add(r.line, 'to announce, but told nowhere', r.refs.join(', '))
  for (const c of commits) {
    const own = [c.id, ...refs(c.subject)], found = own.map(row).find(Boolean)
    if (!found) add(1, 'commit absent from the table', `${c.id} ${c.subject}`)
    // Commits come newest first: a revert that is itself reverted is left to the reader.
    const undone = c.subject.match(/^Revert "(.*)"/)?.[1] ?? c.subject.match(/^revert[:(]\s*(.*)/i)?.[1]
    const first = undone && commits.find((x) => x !== c && (undone.startsWith(x.subject) || x.subject.startsWith(undone) || (c.body ?? '').includes(`reverts commit ${x.id}`)))
    const line = first && [first.id, ...refs(first.subject)].map(row).find(Boolean)
    if (line && announced(line)) add(line.line, 'announced, but undone by a later commit', `${c.id} ${c.subject}`)
  }
  return { rows: rows.length, texts: texts.map((t) => ({ title: t.title, characters: size(t.body), limit: t.limit ?? null })), remarks: remarks.sort((a, b) => a.line - b.line) }
}

export function log(range, repo = '.') {
  if (!/^[^\s-][^\s]*\.\.[^\s.][^\s]*$/.test(range)) throw new Error(`Expected a range such as v1.0..v1.1, not: ${range}`)
  const out = execFileSync('git', ['-C', repo, 'log', '--first-parent', '--format=%h%x1f%s%x1f%b%x1e', '--end-of-options', range, '--'], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] })
  return out.split('\x1e').map((x) => x.trim()).filter(Boolean).map((x) => { const [id, subject, body] = x.split('\x1f'); return { id, subject, body } })
}

if (process.argv[1]?.endsWith('check-news.mjs')) {
  const stop = (m) => { console.error(m); process.exit(2) }
  let o, files, source, commits = []
  try { ({ values: o, positionals: files } = parseArgs({ allowPositionals: true, options: { range: { type: 'string' }, repo: { type: 'string' }, text: { type: 'string' }, json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } })) } catch (e) { stop(`${e.message}\n${HELP}`) }
  if (o.help) { console.log(HELP); process.exit(0) }
  if (files.length !== 1) stop(HELP)
  try { source = readFileSync(files[0], 'utf8') } catch { stop(`Cannot read this file: ${files[0]}`) }
  const { rows, texts } = parse(source)
  if (o.text) {
    const t = texts.find((x) => x.title.toLowerCase() === o.text.toLowerCase())
    if (!t) stop(`No text under the heading "${o.text}". Found: ${texts.map((x) => x.title).join(', ') || 'none'}`)
    console.log(clean(t.body)); process.exit(0)
  }
  if (!rows.length) stop('No working table found: it needs the columns Ref and Decision.')
  if (o.range) try { commits = log(o.range, o.repo) } catch (e) { stop(`Cannot read Git: ${(e.stderr || e.message).toString().trim()}`) }
  const r = check(source, commits)
  if (o.json) console.log(JSON.stringify({ commits: commits.length, ...r }, null, 2))
  else {
    for (const x of r.remarks) console.log(`${files[0]}:${x.line}  ${x.type}: ${x.detail}`)
    for (const t of r.texts) console.log(`${t.title}: ${t.characters} characters${t.limit ? ` of ${t.limit}` : ''}`)
    console.log(`Changes sorted: ${r.rows}. Commits read: ${o.range ? commits.length : 'none, no --range'}. Remarks: ${r.remarks.length}. Whether the proof is right is yours to check.`)
  }
  process.exitCode = r.remarks.length ? 1 : 0
}
