#!/usr/bin/env node
// Points at the gaps of a specification, in French or English. Exit codes: 0 nothing, 1 remarks, 2 could not check.
import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

const HELP = `Usage: node check-spec.mjs <file.md> [more files] [options]
  --kind note|spec|launch   do not read the kind from the "Document" line
  --lang fr|en              do not guess the language
  --json                    result for a program
Exit codes: 0 nothing, 1 remarks, 2 could not check.`

// key: [English name, French name, how its heading is recognised]
const SECTIONS = {
  decision: ['Decision', 'Décision attendue', /decision|décision/],
  problem: ['Problem', 'Problème', /problem|problème/],
  people: ['People', 'Personnes concernées', /people|users\b|who has|personnes|utilisat|pour qui/],
  evidence: ['Evidence', 'Ce que nous savons', /evidence|what we know|nous savons|on sait|preuves|constats/],
  goal: ['Goal and measures', 'Objectif et mesures', /\bgoals?\b|measures|metrics|objectif|mesures|indicateurs/],
  guard: ['What must not get worse', 'Ce qui ne doit pas se dégrader', /get worse|guardrail|se dégrader|garde-fou/],
  scope: ['Scope', 'Périmètre', /scope|périmètre/],
  journey: ['Main journey', 'Parcours principal', /journey|user flow|main flow|parcours/],
  cases: ['Difficult cases', 'Cas difficiles', /difficult cases|edge cases|cas (?:difficiles|limites|particuliers|à (?:gérer|prévoir))/],
  access: ['Accessibility', 'Accessibilité', /accessib/],
  data: ['Personal data', 'Données personnelles', /personal data|privacy|données (?:personnelles|à caractère)|confidentialité/],
  rollout: ['Roll-out and way back', 'Mise en service et retour arrière', /roll-?out|way back|rollback|mise en service|retour arrière|déploiement/],
  ready: ['Readiness', 'État de préparation', /readiness|état de préparation/],
  stories: ['User stories', 'User stories', /stories|récits/],
  questions: ['Open questions', 'Questions ouvertes', /open questions|questions ouvertes|questions en suspens|à (?:valider|trancher)/],
}
const NEEDED = {
  note: ['decision', 'problem', 'people', 'evidence', 'questions'],
  spec: ['decision', 'problem', 'people', 'evidence', 'goal', 'guard', 'scope', 'journey', 'cases', 'access', 'data', 'rollout', 'questions'],
  launch: ['decision', 'ready', 'goal', 'guard', 'rollout', 'questions'],
}
const KINDS = [['note', /opening note|note de départ/], ['launch', /launch check|point de lancement/], ['spec', /specification|spécification/]]
const VAGUE = {
  en: 'fast|quick|quickly|easy|easily|intuitive|intuitively|user-friendly|seamless|seamlessly|smooth|smoothly|robust|modern|as needed|if necessary|as appropriate|and so on|etc',
  fr: 'rapides?|rapidement|facile|faciles|facilement|intuitif|intuitive|intuitifs|intuitives|intuitivement|convivial|conviviale|ergonomique|fluide|fluides|performante?|robuste|moderne|si nécessaire|si besoin|au besoin|le cas échéant|etc',
}
const EDGE = (s) => new RegExp(`(?<![\\p{L}\\p{N}-])(?:${s})(?![\\p{L}\\p{N}-])`, 'giu')
const MARK = /\[(?:known|assumed|missing|connue?s?|supposée?s?|manquante?s?)\s*(?::\s*([^\]]*))?\]/gi
const hasMark = (t) => t.search(MARK) >= 0
const NOBODY = /^(?:[-–—?\s]*|tbd|tbc|n\/?a|unknown|nobody|no one|inconnue?|personne|à (?:définir|préciser|déterminer|nommer)|to be (?:defined|decided|confirmed|named))$/i
// A table with a filled "Source" column already says where each row comes from.
const sourced = (b) => hasMark(b.text) || (b.head ?? []).some((c, i) => /^(?:source|proof|preuve)/.test(c) && !NOBODY.test(b.row[i] ?? ''))
const NOT_MEASURED = /not measured|unmeasured|non mesurée?|pas mesurée?/i
const FRENCH = EDGE('le|la|les|des|une|est|dans|pour|que|qui|sur|avec|du|au|aux'), ENGLISH = EDGE('the|is|are|of|to|in|for|that|with|and|by|on|an')

// Same lines as the source, so that line numbers stay true.
const blank = (s) => s.replace(/[^\n]/g, ' ')
const clean = (t) => t.replace(/\r\n?/g, '\n').replace(/^---\n[\s\S]*?\n---(?=\n)/, blank).replace(/<!--[\s\S]*?-->/g, blank)
  .replace(/^(```|~~~)[\s\S]*?^\1/gm, blank).replace(/`([^`\n]*)`/g, (_, c) => (hasMark(c) ? c : 'x')).replace(/!?\[([^[\]\n]*)\]\([^)\n]*\)/g, '$1')
  .replace(/[’‘]/g, "'").replace(/[\u00a0\u202f]/g, ' ')
const plain = (s) => s.replace(/[*_]/g, '').trim()
const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(plain)
const isRow = (l) => /^\s*\|/.test(l), isRule = (l) => isRow(l) && /^[\s|:-]+$/.test(l) && l.includes('-')

// Cuts lines into paragraphs, list items and table rows. Rows know the titles of their columns.
function blocks(lines, from, to) {
  const out = []
  let open = null, head = null
  for (let i = from; i < to; i++) {
    const l = lines[i]
    if (isRow(l)) {
      open = null
      if (isRule(l)) continue
      if (!head) { head = cells(l).map((c) => c.toLowerCase()); continue }
      out.push({ line: i + 1, row: cells(l), head, text: l })
      continue
    }
    head = null
    if (!l.trim() || /^#{1,6}\s/.test(l) || /^\s*(?:-{3,}|\*{3,})\s*$/.test(l)) { open = null; continue }
    const item = /^\s*(?:[-*+]|\d+[.)])\s+/.test(l)
    if (item || !open) out.push(open = { line: i + 1, item, text: l })
    else open.text += ' ' + l.trim()
  }
  return out
}

export function check(source, { kind, lang } = {}) {
  const text = clean(source), lines = text.split('\n'), remarks = []
  const count = (r) => (text.match(r) ?? []).length
  lang ??= count(FRENCH) > count(ENGLISH) ? 'fr' : 'en'
  const name = (k) => SECTIONS[k][lang === 'fr' ? 1 : 0]
  const add = (line, type, detail) => remarks.push({ line, type, detail: plain(detail).replace(/\s+/g, ' ').slice(0, 110) })

  const top = lines.find((l) => /^\W*document\W*:/i.test(l))?.toLowerCase() ?? ''
  kind ??= KINDS.find(([, r]) => r.test(top))?.[0] ?? 'spec'

  const heads = lines.flatMap((l, i) => { const m = l.match(/^(#{1,6})\s+(.*)/); return m ? [{ at: i, level: m[1].length, title: m[2].toLowerCase() }] : [] })
  const end = (h) => heads.find((x) => x.at > h.at && x.level <= h.level)?.at ?? lines.length
  const found = {}
  for (const h of heads.filter((x) => x.level === 2)) for (const [k, [, , r]] of Object.entries(SECTIONS)) if (r.test(h.title)) (found[k] ??= []).push({ line: h.at + 1, blocks: blocks(lines, h.at + 1, end(h)) })
  for (const k of NEEDED[kind]) {
    if (!found[k]) add(1, 'section missing', name(k))
    else if (found[k].every((s) => !s.blocks.length)) add(found[k][0].line, 'section empty', name(k))
  }

  // Claims: every paragraph, item or row of these sections says where it comes from.
  const claims = new Map(['problem', 'people', 'evidence', 'ready'].flatMap((k) => (found[k] ?? []).flatMap((s) => s.blocks.map((b) => [b.line, b]))))
  for (const b of claims.values()) if (!sourced(b) && !/:\s*$/.test(plain(b.text))) add(b.line, 'claim without mark', b.text)
  lines.forEach((l, i) => { for (const m of l.matchAll(MARK)) if (NOBODY.test((m[1] ?? '').trim())) add(i + 1, 'mark without source, test or person', m[0]) })

  // Measures: today's value is given with its source, or said not to exist.
  for (const k of ['goal', 'guard']) for (const s of found[k] ?? []) {
    const today = (b) => b.head?.findIndex((c) => /^(?:today|now|current|baseline|aujourd'hui|valeur actuelle|actuel)/.test(c)) ?? -1
    const rows = s.blocks.filter((b) => today(b) >= 0)
    if (!rows.length && s.blocks.length) add(s.line, 'no table of measures with a "today" column', name(k))
    for (const b of rows) {
      const v = b.row[today(b)] ?? ''
      if (NOBODY.test(v)) add(b.line, 'measure without a value today', b.row[0])
      else if (!NOT_MEASURED.test(v) && !sourced(b)) add(b.line, "today's value without source", `${b.row[0]}: ${v}`)
    }
  }

  // Stories: a heading such as "### S1. Title", with one full example at least.
  const stories = heads.filter((h) => h.level > 1 && /^(?:s|us)[- ]?\d+\b/.test(h.title))
  for (const h of stories) {
    const body = lines.slice(h.at + 1, end(h)).join('\n')
    const full = [/\bgiven\b/i, /\bwhen\b/i, /\bthen\b/i].every((r) => r.test(body)) || ['étant donnée?s?|sachant', "quand|lorsque|lorsqu'\\p{L}+", 'alors'].every((s) => EDGE(s).test(body))
    if (!full) add(h.at + 1, 'story without example', h.title)
  }
  if (found.stories && !stories.length) add(found.stories[0].line, 'no story recognised', 'expected headings such as "### S1. Title"')

  for (const s of found.questions ?? []) for (const b of s.blocks) {
    if (!b.row && !b.item) continue
    const i = b.head?.findIndex((c) => /owner|who|responsable|porteur|qui\b/.test(c)) ?? -1
    const who = b.row ? b.row[i] ?? '' : plain(b.text).match(/(?:owner|responsable|porteur)\s*:\s*([^.;,)]*)/i)?.[1] ?? ''
    if (NOBODY.test(who.trim())) add(b.line, 'open question without owner', b.row?.[0] ?? b.text)
  }

  // Vague words, outside headings, quotations and lines that give the figure.
  lines.forEach((l, i) => {
    if (/^\s*(?:#|>)/.test(l)) return
    const t = l.replace(/«[^»]*»|"[^"]*"|“[^”]*”|\[[^\]]*\]/g, ' ')
    for (const m of t.matchAll(/(?<![\p{L}])(?:TODO|TBD|TBC|lorem ipsum|à compléter)(?![\p{L}])/gu)) add(i + 1, 'left to fill', m[0])
    if (/\d\s*(?:ms|s|sec\p{L}*|min\p{L}*|h|heures?|hours?|clics?|clicks?|taps?|%)(?!\p{L})/iu.test(t)) return
    for (const m of t.matchAll(EDGE(VAGUE[lang]))) add(i + 1, 'vague word', `${m[0]}: ${lang === 'fr' ? 'dire ce que l’on pourra constater' : 'say what could be observed'}`)
  })
  return { kind, lang, stories: stories.length, remarks: remarks.sort((a, b) => a.line - b.line) }
}

if (process.argv[1]?.endsWith('check-spec.mjs')) {
  const stop = (m) => { console.error(m); process.exit(2) }
  let o, files
  try { ({ values: o, positionals: files } = parseArgs({ allowPositionals: true, options: { kind: { type: 'string' }, lang: { type: 'string' }, json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } })) } catch (e) { stop(`${e.message}\n${HELP}`) }
  if (o.help) { console.log(HELP); process.exit(0) }
  if (!files.length || (o.kind && !NEEDED[o.kind]) || (o.lang && !VAGUE[o.lang])) stop(HELP)
  const results = files.map((file) => {
    let source
    try { source = readFileSync(file, 'utf8') } catch { stop(`Cannot read this file: ${file}`) }
    if (!source.trim()) stop(`This file is empty: ${file}`)
    return { file, ...check(source, o) }
  })
  if (o.json) console.log(JSON.stringify(results, null, 2))
  else for (const r of results) {
    for (const x of r.remarks) console.log(`${r.file}:${x.line}  ${x.type}: ${x.detail}`)
    console.log(`${r.file}: ${r.kind}, stories: ${r.stories}, remarks: ${r.remarks.length}. This reads the form only: whether the claims are true is yours to check.`)
  }
  process.exitCode = results.some((r) => r.remarks.length) ? 1 : 0
}
