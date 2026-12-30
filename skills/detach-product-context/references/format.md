# The format

> Read when you write `product.md` or change one of its lines.

The file is called `product.md` and sits at the root of the project. The headings, the columns and the marks do not change: people learn where to look, and other skills find what they need.

## English

```md
# Product: Allotment planner

Updated: 9 June 2027

## Product
A town rents garden plots to residents. Web page for applicants, back-office for the town hall. [known: README.md, read 9 June 2027]

## Users
- **Applicants**: wait for a plot, often for more than a year. [known: waiting list, May 2027]
- **Plot officer**: one person, handles every request alone. [known: plot officer, 9 June 2027]

## Words
| Use | Avoid | Meaning |
| --- | --- | --- |
| plot | garden, lot | One numbered piece of land, rented to one household |

## Goals
- Fewer plots left empty between two tenants, in 2027. [known: council of 14 January 2027]

## Measures
| Measure | Today | Source |
| --- | --- | --- |
| Plots empty for over a month | 11 of 160 | Plot register, May 2027 |

## Limits
- Applications on paper stay possible. [known: council of 14 January 2027]

## Documents
- [Letting rules](docs/rules.md): who can apply, order of the list
```

## French

```md
# Produit : Jardins partagés

Mis à jour : 9 juin 2027

## Produit
## Utilisateurs
## Mots
| Employer | Éviter | Sens |
| --- | --- | --- |
## Objectifs
## Mesures
| Mesure | Aujourd’hui | Source |
| --- | --- | --- |
## Limites
## Documents
```

Use one language for all the headings. In French, put a non-breaking space before `: ; ? !` and inside « », marks included.

## What each part holds

| Section | Holds | Does not hold |
| --- | --- | --- |
| Product | What it does, for whom, on which devices, how it earns its money. Three sentences | The history of the company |
| Users | Each group: their situation, and what makes their work difficult. Include those who never open the product but receive its effects | Invented portraits with a first name and an age |
| Words | The terms that people mix up | The whole dictionary of the trade |
| Goals | The change wanted, and until when | A list of features to build |
| Measures | Today's value, with its count and its period | A target. It goes in "Goals" |
| Limits | What the team will not do, or must respect: law, money, promise, device | The faults of the current version |
| Documents | Where the detail is, and what each file contains | Everything in the `docs` folder |

- `Updated` is the last day someone changed the page or went through all of it. Each fact keeps its own date in its mark: a change to one line does not make the others recent.
- In "Measures", the "Source" column does the work of the mark. For a value nobody has, write "not measured" and, under "Source", who could count it.
- "Words" and "Documents" need no mark. If a term is still disputed, say so in its row.
- A section left out because it is confidential is announced in your message, not on a page that outsiders read.
- One mark covers a whole paragraph if everything in it comes from the same place.
- Links are relative, so that they work on every computer. Do not link to a file that outsiders should not know about.

## Several products in one project

Agents look at the root. If one repository holds two products with different users, ask the user which one the root page describes. Write a second page in the folder of the other product, and link it from "Documents".
