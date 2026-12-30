# The document

> Read when you write an opening note, a build specification or a launch check.

## Contents

- [The top of the page](#the-top-of-the-page)
- [Opening note](#opening-note)
- [Build specification](#build-specification)
- [Launch check](#launch-check)
- [Measures](#measures)
- [Difficult cases](#difficult-cases)
- [Accessibility](#accessibility)
- [Personal data](#personal-data)
- [French wording](#french-wording)

## The top of the page

A title that names the subject, then a few lines, with a blank line between them so that they stay separate:

```md
# Return a tool after closing time

**Document**: build specification

**Status**: draft, 4 May 2027

**Decides**: the person in charge of the workshop
```

`Document` tells the checker which form to expect: opening note, build specification, launch check. In French: note de départ, spécification, point de lancement. Give a role when you do not know the name.

Use level 2 headings for the sections below, in this order. The French headings are in [French wording](#french-wording).

## Opening note

It answers "do we spend time on this?", so it describes no solution in detail.

- **Decision**: what you recommend, study, set aside or solve now, and what the study would cost if somebody can say.
- **Problem**: who is stuck, when, what they do instead.
- **People**: who has it, how many, who else is affected.
- **Evidence**: what you know, and the strongest reason to doubt it.
- **Open questions**: the two or three that would change the decision, and the cheapest way to answer each.

Add one sentence on what result would make you drop the subject. Written before the study, it is honest. Written after, it is an excuse.

## Build specification

- **Decision**: what is to be approved, the recommendation, the main bet and how to check it, a disagreement if there is one, and what can begin now if a date is set. Two short paragraphs at most.
- **Problem**, **People**, **Evidence**: as above, with every claim marked. People includes those who do not use the screen but receive its effects, such as an accountant or a colleague.
- **Goal and measures**: the change expected for people, then a table. Put the hypothesis in one sentence: if we do this, for these people, that measure should move, because of this reason.
- **What must not get worse**: a second table. Think of what the change could harm: errors, waiting time, support, another group of users, income.
- **Scope**: "In" and "Out", with a reason for each thing left out.
- **Main journey**: numbered steps from the real entrance to the result, then the rules that always hold. Say which rules come from the business and which you propose. When a request passes through several people, name its states, who moves it from one to the next, and how it can end.
- **Difficult cases**: a table, situation and what happens.
- **Accessibility** and **Personal data**: see below.
- **Roll-out and way back**: who gets it first, what you watch, what makes you stop, who decides to stop, and how to return to the earlier state. Say what becomes of data created in the meantime.
- **User stories**: see [User stories](stories.md).
- **Open questions**: a table with question, what the answer changes, what we do in the meantime, owner, and the step that cannot be finished without the answer. If the interim choice lets a story begin, that story is not blocked. If the answer could cancel the work, say so and put the question first, even when nobody is blocked. Put first what must be verified in the existing product before anyone writes code.

Do not give dates or effort the team has not given. A date wished for by the user is a wish: say so.

## Launch check

It compares what was promised with what is there. Take the specification and look for proof: a test, a screen, a setting, a trial.

- **Decision**: open, open to a few, or wait, and the reason.
- **Readiness**: one row for each promise and each serious case of the specification, with its state and a mark. "Ready" needs a proof, `[known: trial of 3 May]`. Without one, write "not verified" and who can look.
- **Goal and measures**, **What must not get worse**: today's values, taken before the opening, and the proof that they are being recorded.
- **Roll-out and way back**: the way back has been tried, by whom, and how long it took. People in support know what changes.
- **Open questions**: only those that prevent the opening or must be answered soon after.

A single serious item without proof is enough to recommend waiting. Do not turn the rows into a score.

## Measures

| Measure | Today | Target | Read when | Source |
| --- | --- | --- | --- | --- |
| Tools returned late, as a share of loans | 14 of 90 `[known: loan register, May]` | Proposed: 7 of 90 | One month after opening | Loan register |
| Calls about returns | not measured | Set after the first count | Before building | Tally kept at the desk |

The table of "What must not get worse" has the same columns, with "Limit" in place of "Target": the point at which you stop or look closer.

- Give the count beside the percentage. "16 %" of 90 and of 9,000 do not have the same weight.
- Without a value today, write "not measured" and how to obtain one. The target waits for it: a target without a starting point cannot be judged.
- Measure the change in people's lives, not the use of the button. Use is a second measure that helps to explain the first.
- Decide how you will read it before opening. Barry O'Reilly describes this habit in [How to implement hypothesis-driven development](https://barryoreilly.com/explore/blog/how-to-implement-hypothesis-driven-development/).

## Difficult cases

Go through this list and keep what can really happen here. Say what the person sees and what state things are in afterwards.

- **Nothing yet**: first use, empty list, no result.
- **Error**: wrong entry, service that does not answer, payment refused. What is kept?
- **Slow or offline**: what shows that work is in progress, when it gives up, whether trying again acts twice.
- **Permissions**: who can see, do, approve. What does someone without the right see? Children, former members, shared accounts.
- **Undo**: until when, by whom, what cannot be undone and how it is announced.
- **At the same time**: two people act on the same thing, or it changes while the screen is open. Look also for two different actions, each allowed alone, that break a rule together: each of the last two volunteers of an evening cancels, and nobody is left.
- **Limits**: first and last moment, maximum number, time zones, duplicates.
- **Outside the screen**: a person who cannot use it, or who phones. The older way must still have an answer.

## Accessibility

Name what matters for this journey, rather than "conforms to the standard". Reference: [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Points that a feature often brings into play:

- everything can be done with a keyboard (2.1.1), and dragging has another way (2.5.7);
- an error is identified in text, not only by a colour (3.3.1, 1.4.1);
- a message that appears without a change of page is announced by a screen reader (4.1.3);
- a time limit can be extended or removed (2.2.1);
- an act with legal or financial effect, or one that deletes data, can be undone, checked or confirmed (3.3.4).

Say who verifies it, and how.

## Personal data

For each piece of data: why it is needed, who sees it, how long it is kept, how it is deleted or exported. Leave out what the result does not need. An event sent to a statistics tool is also data.

In the European Union, the GDPR asks for a stated purpose and no more data than necessary ([article 5](https://gdpr-info.eu/art-5-gdpr/)), and a legal basis ([article 6](https://gdpr-info.eu/art-6-gdpr/)). Protection is considered from the design stage ([article 25](https://gdpr-info.eu/art-25-gdpr/)). Data about health, beliefs or trade union membership is subject to stricter rules ([article 9](https://gdpr-info.eu/art-9-gdpr/)). If the risk to people may be high, an impact assessment comes before the work ([article 35](https://gdpr-info.eu/art-35-gdpr/)). In France, the CNIL explains [when it is required](https://www.cnil.fr/fr/ce-quil-faut-savoir-sur-lanalyse-dimpact-relative-la-protection-des-donnees-aipd): children and sensitive data are among its criteria.

You spot the subject and write the question. The legal answer belongs to the person in charge of data protection: name that role as owner.

## French wording

| English | French heading |
| --- | --- |
| Decision | Décision attendue |
| Problem | Problème |
| People | Personnes concernées |
| Evidence | Ce que nous savons |
| Goal and measures | Objectif et mesures |
| What must not get worse | Ce qui ne doit pas se dégrader |
| Scope (In, Out) | Périmètre (Inclus, Exclu) |
| Main journey | Parcours principal |
| Difficult cases | Cas difficiles |
| Accessibility | Accessibilité |
| Personal data | Données personnelles |
| Roll-out and way back | Mise en service et retour arrière |
| Readiness | État de préparation |
| User stories | User stories |
| Open questions | Questions ouvertes |

- Table columns: Mesure, Aujourd’hui, Cible (or Limite), Lecture, Source. Question, Ce que la réponse change, En attendant, Responsable, Avant.
- Keep the English words French teams really use: user story, back-office, bug, sprint. Otherwise write French: « périmètre » for scope, « valeur actuelle » for baseline, « retour arrière » for rollback, « mise en service » for rollout, « à ne pas dégrader » for guardrail.
- Name the people by their role in the product: « les parents », « le secrétariat ». « Les utilisateurs » only when the role does not matter.
- Prefer the verb: « le parent annule la séance », not « l’annulation de la séance est effectuée par le parent ».
- Requirements are in the present: « l’application affiche », not « l’application devra afficher ».
- Non-breaking space before `: ; ? !` and inside « », marks included.
