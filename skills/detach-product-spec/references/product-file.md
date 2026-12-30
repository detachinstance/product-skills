# The product file

> Read when the project has a `product.md`, or when the user wants to stop repeating the same information.

`product.md`, at the root of the project, holds what stays true from one document to the next. It fits on one page. Anything about a single feature belongs in its specification.

## Format

```md
# Product: Tool library

Updated: 4 May 2027

## Product
A workshop lends tools to its members. Web page for members, back-office for the desk.

## Users
- **Members**: borrow in the evening, on their phone. [known: loan register, April]
- **Desk volunteers**: two per shift, some for the first time. [known: rota, April]

## Words
| Use | Avoid | Meaning |
| --- | --- | --- |
| loan | order | A tool taken out by a member |

## Goals
- Fewer tools returned late, this year. [known: committee of 12 January]

## Measures
| Measure | Today | Source |
| --- | --- | --- |
| Loans returned late | 14 of 90 | Loan register, April |

## Limits
- No paid text messages. [known: committee of 12 January]

## Documents
- [Loan rules](docs/rules.md): deposits and exclusions
```

French headings: Produit, Utilisateurs, Mots, Objectifs, Mesures, Limites, Documents, and « Mis à jour ». Columns: Employer, Éviter, Sens. Mesure, Aujourd’hui, Source.

Every section is optional. An absent section means "not known here", never "none". Claims carry the same marks as in a specification.

## Read it

- Use its words in the document, and its measures with their date. If a value looks old, say so rather than repeat it as current.
- Follow the links in "Documents" only when the subject needs them.
- The user's request prevails over the file for the document in progress. Point out the difference, and let the user decide whether the file is out of date.

## Create or change it

- Offer it once, at the hand-over, when the same facts will clearly be used again. If the user does not answer or says no, do not insist, and work without it.
- Fill it only with facts from the conversation and the project's files. Leave out empty sections.
- Before writing, look at who can read the project: `gh repo view --json visibility`, or ask. If the repository is public or shared outside the team, name what is confidential in the draft: goals, figures, clients, unannounced plans. Then let the user choose between leaving it out, a private place, or a file Git ignores.
- Show the lines to be added or changed, and wait for agreement. Never change it as a side effect of another request.
- No personal details of clients or people interviewed, and no password or access key.
