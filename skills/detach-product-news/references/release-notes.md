# Release notes

> Read when you tell users what changed in a version or a period.

## Contents

- [List the changes](#list-the-changes)
- [Sort them](#sort-them)
- [Is it really available?](#is-it-really-available)
- [Write the notes](#write-the-notes)
- [Short versions](#short-versions)
- [Check the file](#check-the-file)
- [French wording](#french-wording)

## List the changes

In a Git project, between two versions:

```sh
git log --first-parent --reverse --format='%h %as %s%n%b' v2.3..v2.4
```

This gives one entry for each merged pull request. Without `--first-parent`, you also see the commits inside it.

Take the tags from `git tag --sort=-creatordate`. If there are none, ask for the two dates or commits. Look also for the reverse of a change: a commit named "Revert", or a later one that undoes part of it.

From tickets or a list, "done" means what the team says it means. Ask, or look for the proof below.

## Sort them

Begin the file with a working table that stays with the team. Every change has one line, including those you leave out: this is how somebody can disagree with your choice.

```md
# Release 2.4

Working table, not for publication.

| Ref | Change for people | Decision | Available to | Proof |
| --- | --- | --- | --- | --- |
| #88 | Loans can be extended from the phone | announce | Members, iOS and Android | [known: deployment log, 3 May] |
| #90 | Old door codes stop working on 30 June | announce | All members | [known: deployment log, 3 May] |
| #92 | Reminders sent a day late | announce | Members with a loan due on a Sunday | [known: ticket 41, trial of 4 May] |
| #91 | Loan history in the web page | wait | Nobody, option off | [known: settings file] |
| #85, a1b2c3d | Library updates | leave out | | |
```

- **announce**: somebody outside the team notices it, and can use it now.
- **wait**: real, but not available yet, not proven, or waiting for somebody's decision. A `[missing: …]` in the proof means wait. Say in "Available to" what is missing.
- **leave out**: internal work, a change added and removed in the same period, a repair of something never published.

Use the number of the pull request or ticket, or the short commit identifier. In French, the columns are Réf., Changement pour l’utilisateur, Décision, Disponible pour, Preuve, and the decisions « annoncer », « attendre », « écarter ».

Speed, security and small repairs are noticed too. Keep one if people suffered from the fault or have something to do.

## Is it really available?

For each line to announce, look for the four answers. A merged pull request gives none of them.

1. **Deployed?** The version is in service on this platform: deployment log, store page, a trial of the product. A mobile version may still be under review or offered to only some users.
2. **Switched on?** Search the settings and the code for the option that hides it.
3. **For whom?** Plan, role, country, platform, share of users.
4. **From when?** If it opens later, the notes wait, or that line does.

If the user says it is live, that is a proof: `[known: the request]`. If you find the opposite in the project, point it out.

When platforms differ, give each one its own line in the table, with its own proof: the web version proves nothing about the phone. Write one text per platform. Under the table, write the condition for each: "Publish the App Store text when Apple has approved 2.4". On a shared page, announce what everybody named in the line can use, and say plainly what follows: "On iPhone, this arrives with version 2.4, which Apple is reviewing". Give no date for a decision that belongs to somebody else.

## Write the notes

```md
## Release notes

### To do before 30 June

**Create your door code again.** Codes made before 3 May stop working on 30 June. Open My account > Door code > New code. If you do nothing, the door will not open from 1 July. [from: #90]

### New

**Extend a loan from your phone.** Open the loan and press Extend, until the evening before it is due. For members, on iPhone and Android. [from: #88]

### Fixed

**Reminders sent a day late.** From 2 to 19 April, members with a loan due on a Sunday got their reminder on Monday. New reminders leave on time. Late fees from those days have not been refunded: write to desk@example.org. [from: #92]
```

- `[from: #88]` ties a paragraph to its change. The checker removes it from the text to publish.
- **To do** comes first, and only exists if there is something to do: who is concerned, what stops, on which date, the exact path, and what happens to those who do nothing. An option removed or a price changed belongs here even if nothing has to be done.
- **New** starts with what people can do, then where, then for whom. One or two sentences.
- **Fixed** says what was wrong, for whom and since when, and what is not repaired: old messages, lost data, amounts already charged. "Various fixes" is fine only for faults nobody could have noticed.
- Leave out the words of the team: refactoring, flag, endpoint, ticket number.
- A single change needs no headings. If nothing is worth announcing, say so to the user instead of filling a page.
- Do not promise the next version.

## Short versions

Write each one for its place, instead of cutting the long one from the end. Go through the lines to announce again: keep all those that concern the readers of that place, repairs included, as long as they fit. Put it under its own level 2 heading, in the same file. If only one thing fits, it is the thing to do before a date.

| Heading in the file | Limit | What to know |
| --- | --- | --- |
| `App Store` | [4,000 characters](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information) | The first lines count most. Apple asks that [significant changes be listed](https://developer.apple.com/app-store/review/guidelines/), while small repairs may have a general sentence. Do not name other mobile platforms |
| `Google Play` | [500 characters for each language](https://support.google.com/googleplay/android-developer/answer/9859348) | Google does not want advertising or calls to action here. Give the change and its deadline as facts: "Door codes made before 3 May stop working on 30 June. New ones are made in My account" |
| `In-app` | The space the product has, otherwise your proposal | One change, one button that leads to it. Show it only to those concerned |
| `Email` | None | Subject with the action and its date. The request in the first lines. One email for one group of readers |

The limits were read on the official pages in December 2026. If the text comes close, open the page again.

Set another limit in the heading: `## In-app (limit 160)`. A store shows plain text: no bold, no links in Markdown. End each line or paragraph with its `[from: …]`. In a store text, mention only what exists in that application. A web-only export has no place there.

## Check the file

```sh
node <skill folder>/scripts/check-news.mjs release-2.4.md --range v2.3..v2.4 --repo path/to/project
```

It reports:

- a commit absent from the table, or announced although a later one undoes it;
- an announced change without proof, with something still missing, or told nowhere;
- a paragraph in bold, or a whole text, without `[from: …]`;
- a text too long, Markdown in a store text, team words left in a public one.

Without `--range`, it does not read Git. It only ever reads.

Correct the choice or the text, not the mark. Then take the clean text, without the `[from: …]` marks:

```sh
node <skill folder>/scripts/check-news.mjs release-2.4.md --text "Google Play"
```

Without Node.js, go through the table by hand: every line to announce has a proof and a paragraph, and every paragraph has a line.

## French wording

| English | French |
| --- | --- |
| Release notes | Notes de version, or Nouveautés on a public page |
| To do before 30 June | À faire avant le 30 juin |
| New | Nouveau |
| Improved | Amélioré |
| Fixed | Corrigé |
| In-app | Dans l’appli |
| Email | E-mail |

- In the table and the marks: `[tiré de : #88]`, `## Dans l’appli (limite 160)`.
- « Vous pouvez désormais… » once at most. The infinitive or the present is enough: « Prolongez un prêt depuis votre téléphone. »
- Avoid « Nous sommes ravis de », « fait peau neuve », « diverses améliorations », « expérience optimisée ».
- Write « Les rappels partaient avec un jour de retard », not « Correction d’un dysfonctionnement relatif aux rappels ».
- Follow the product: « vous » or « tu », and the exact names of its menus and buttons.
