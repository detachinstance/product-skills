// Tries the checker on pages with a known answer. Usage: node test.mjs
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { check, dates } from './check-product.mjs'

const here = fileURLToPath(new URL('.', import.meta.url)), dir = mkdtempSync(join(tmpdir(), 'product-'))
mkdirSync(join(dir, 'docs')); writeFileSync(join(dir, 'docs/rules.md'), 'x')
const today = new Date('2027-06-20T12:00:00')
let failed = 0
const say = (name, ok, more = '') => { if (!ok) failed++; console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : ` ${more}`}`) }
const run = (t, o = {}) => check(t, { root: dir, today, ...o }).remarks
const quiet = (name, t) => { const r = run(t); say(name, !r.length, JSON.stringify(r)) }
const finds = (name, t, type, line, o) => { const r = run(t, o); say(name, r.length === 1 && r[0].type === type && (!line || r[0].line === line), JSON.stringify(r)) }

// The complete example of the format page must pass its own checker.
const EN = readFileSync(join(here, '../references/format.md'), 'utf8').match(/```md\n(# Product:[\s\S]*?)```/)[1]
const FR = `# Produit : Jardins partagés

Mis à jour : 9 juin 2027

## Produit
Une ville loue des parcelles. [connu : README.md]

## Utilisateurs
- **Demandeurs** : attendent une parcelle. [supposé : appeler dix demandeurs]

## Mots
| Employer | Éviter | Sens |
| --- | --- | --- |
| parcelle | jardin | Un terrain numéroté |

## Objectifs
- Moins de parcelles vides, d’ici fin 2027. [connu : conseil du 14 janvier 2027]

## Mesures
| Mesure | Aujourd’hui | Source |
| --- | --- | --- |
| Parcelles vides | 11 sur 160 | Registre, mai 2027 |
| Appels | non mesuré | L’accueil peut les compter |

## Limites
- Le papier reste possible. [connu : conseil du 14 janvier 2027]

## Documents
- [Règlement](docs/rules.md#ordre) : qui peut demander
`
const swap = (a, b, t = EN) => { if (!t.includes(a)) throw new Error(`test text not found: ${a}`); return t.replace(a, () => b) }

quiet('the English example passes', EN)
quiet('a French page passes', FR)
quiet('non-breaking spaces change nothing', FR.replace(/ ([:;?!])/g, '\u00a0$1'))
finds('title', swap('# Product: Allotment planner', '# About us'), 'title', 1)
finds('no date', swap('Updated: 9 June 2027', ''), 'no date of update')
finds('unreadable date', swap('9 June 2027\n', '09/06/27\n'), 'date of update not understood')
finds('future date', swap('9 June 2027\n', '9 July 2027\n'), 'date of update in the future')
finds('page not reviewed', swap('9 June 2027\n', '9 June 2026\n'), 'page not reviewed')
finds('other heading', `${EN}\n## Roadmap\nLater.\n`, 'heading not in the format')
finds('French heading in an English page', swap('## Documents', '## Limites'), 'heading not in the format')
finds('section twice', `${EN}\n## Goals\n- One. [known: council, June 2027]\n`, 'section written twice')
finds('empty section', EN.replace(/## Limits\n.*\n/, '## Limits\n'), 'section empty: leave it out')
finds('wrong columns', swap('| Use | Avoid | Meaning |', '| Term | Not | Meaning |'), 'columns not in the format')
finds('user without a source', swap(' [known: waiting list, May 2027]', ''), 'fact without a source')
finds('product without a source', swap(' [known: README.md, read 9 June 2027]', ''), 'fact without a source')
finds('measure without a source', swap('Plot register, May 2027', ''), 'fact without a source')
finds('measure without a value', swap('11 of 160', '?'), 'measure without a value')
finds('empty mark', swap('[known: README.md, read 9 June 2027]', '[known]'), 'mark without source, test or person')
finds('old source', swap('waiting list, May 2027', 'waiting list, May 2026'), 'old source')
finds('old measure', swap('Plot register, May 2027', 'Plot register, 2025'), 'old source')
finds('source without a year', swap('waiting list, May 2027', 'waiting list, April'), 'source without a year')
finds('passed goal', swap('in 2027.', 'by March 2027.'), 'date passed')
finds('passed goal in French', swap('d’ici fin 2027', 'd’ici le 1er mars 2027', FR), 'date passed')
finds('broken link', swap('docs/rules.md', 'docs/none.md'), 'broken link')
finds('link of one computer', swap('docs/rules.md', '/Users/x/rules.md'), 'link that only works on one computer')
finds('too long', EN, 'longer than one page', 1, { words: 50 })
quiet('a mark over two lines of one item', swap('. [known: README.md, read 9 June 2027]', '.\nMore. [known: README.md, read 9 June 2027]'))
quiet('a mark that holds a link', swap('[known: README.md, read 9 June 2027]', '[known: [rules](docs/rules.md), May 2027]'))
quiet('a shared address', swap('Web page', 'Write to support@example.org. Web page'))
quiet('counts and dates are not phone numbers', swap('11 of 160', '1 240 sur 18 600, 2027-05-04'))
finds('personal address', swap('Web page', 'Ask ana.fictive@example.org. Web page'), 'possible personal detail')
for (const p of ['06 12 00 45 78', '+33 6 12 00 45 78', '+44 20 7946 0000', '020 7946 0000', '555-555-0100']) finds(`phone ${p}`, swap('Web page', `Call ${p}. Web page`), 'possible personal detail')
finds('password', swap('Web page', 'mot de passe : Louche-7781. Web page'), 'possible secret')
finds('key in a comment', `${EN}<!-- ghp_${'a1'.repeat(15)} -->\n`, 'possible secret')
finds('password in an address', swap('Web page', 'postgres://admin:hunter22@db.example.org. Web page'), 'possible secret')
say('the secret is not printed', !JSON.stringify(run(swap('Web page', 'password: Louche-7781. Web page'))).includes('Louche'))
quiet('the word "token" alone', swap('one person, handles', 'one person, uses a token, handles'))
say('may and mars alone are words', !dates('people may march to mars').length)
say('quarter', dates('T1 2027')[0].at === 2027 * 12 + 2)

const cli = (...a) => spawnSync(process.execPath, [join(here, 'check-product.mjs'), ...a], { encoding: 'utf8' })
const file = join(dir, 'product.md'); writeFileSync(file, EN)
say('exit 0', cli(file, '--today', '2027-06-20').status === 0)
say('exit 1', cli(file, '--today', '2029-06-20').status === 1)
say('links follow --root', cli(file, '--today', '2027-06-20', '--root', join(dir, 'docs')).status === 1)
say('exit 2', [[], ['none.md'], [file, '--months', 'x'], [file, '--today', 'soon'], [file, '--root', 'none']].every((a) => cli(...a).status === 2))
say('json', JSON.parse(cli(file, '--json', '--today', '2027-06-20').stdout).remarks.length === 0)
rmSync(dir, { recursive: true, force: true })
console.log(failed ? `${failed} failed` : 'All good')
process.exitCode = failed ? 1 : 0
