# The product file

> Read when the project has a `product.md`, or when the same facts come back in every request.

`product.md`, at the root of the project, holds what stays true from one document to the next. It fits on one page. Anything about a single feature belongs in its specification.

## Format

```md
# Product: Tool library

Updated: 4 May 2027

## Product
A workshop lends tools to its members. Web page for members, back-office for the desk. [known: README.md, read 4 May 2027]

## Users
- **Members**: borrow in the evening, on their phone. [known: loan register, April 2027]
- **Desk volunteers**: two per shift, some for the first time. [known: rota, April 2027]

## Words
| Use | Avoid | Meaning |
| --- | --- | --- |
| loan | order | A tool taken out by a member |

## Goals
- Fewer tools returned late, this year. [known: committee of 12 January 2027]

## Measures
| Measure | Today | Source |
| --- | --- | --- |
| Loans returned late | 14 of 90 | Loan register, April 2027 |

## Limits
- No paid text messages. [known: committee of 12 January 2027]

## Documents
- [Loan rules](docs/rules.md): deposits and exclusions
```

French headings: Produit, Utilisateurs, Mots, Objectifs, Mesures, Limites, Documents, and « Mis à jour ». Columns: Employer, Éviter, Sens. Mesure, Aujourd’hui, Source.

Every section is optional. An absent section means "not known here", never "none". Claims carry the same marks as in a specification.

## Read it

- Use its words in the document, and its measures with their date. If a value looks old, say so rather than repeat it as current.
- Follow the links in "Documents" only when the subject needs them.
- The user's request prevails over the file for the document in progress. Point out the difference, and let the user decide whether the file is out of date.

## Suggest it, or a change

This skill reads the page and never writes it.

- If the same facts will clearly be used again and there is no page, say so once at the hand-over. `detach-product-context` creates it, if it is installed.
- If the document you have just written shows that a line is out of date, give the exact line to change, with its source. The user decides.
- Leave out of your suggestion the personal details of clients or people interviewed, and any password or access key.
