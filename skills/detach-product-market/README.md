<img src="../../assets/detach-product-market.svg" alt="" width="180">

# Detach-product-market

[Français](#français) · [English](#english)

## Français

Votre agent compare votre produit aux autres options de vos clients pour vous aider à prendre une décision. Chaque affirmation renvoie à une source et à sa date de lecture.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-market.jpg"><img src="../../assets/exemples/detach-product-market.webp" alt="Un tableau comparatif avec ses sources" width="600"></picture>

Chaque case indique sa source. Sans source fiable, elle reste « à vérifier ».

### Exemples de demandes

- « Compare-nous à nos deux concurrents, on doit décider jeudi si on lance une offre gratuite. »
- « Le directeur dit que tout le monde propose un essai de 30 jours, c’est vrai ? »
- « Notre comparatif date de mars : vérifie ce qui a changé. »
- « Relis cette page “nous contre eux” avant sa mise en ligne. »

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-market
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-market` dans Claude Code ou `$detach-product-market` dans Codex.

### Déroulement

Votre agent :

1. part de la décision à prendre et de ce qui la ferait pencher d’un côté ou de l’autre ;
2. recense les vraies alternatives, y compris le tableur, une personne qui s’en charge ou ne rien faire ;
3. retient quelques critères, chacun lié à un besoin de vos utilisateurs ;
4. consulte d’abord les pages officielles et relève les prix avec leur devise, leurs taxes, leur période et leur pays ;
5. compare, montre aussi où les autres sont meilleurs, puis recommande une décision.

Il distingue ce qu’une entreprise annonce, ce que quelqu’un a constaté et ce que des clients rapportent. S’il ne trouve pas une information, il l’écrit au lieu de répondre « non ».

Il ne crée pas de compte et ne contourne ni connexion ni page bloquée : il vous donne alors l’adresse à ouvrir. Il lui faut un accès au web pour lire les pages. Avant de publier un comparatif, demandez l’avis d’un juriste : la publicité comparative est encadrée, notamment en France.

Un script repère les cases sans source, les prix incomplets et les sources de plus de 90 jours. Il nécessite Node.js 20 et n’ouvre pas les pages : il ne sait pas si une source dit vrai.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent compares your product with whatever else your customers could use, so you can make a decision. Every claim points to a source and the date it was read.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-market.jpg"><img src="../../assets/exemples/detach-product-market.webp" alt="A comparison table with its sources" width="600"></picture>

Every cell shows its source. Without a reliable one, it stays marked “to check”. The text in the picture is in French.

### Things to ask

- "Compare us with our two main competitors. We decide on Thursday whether to raise prices."
- "What do people use instead of our app?"
- "How much does this competitor charge for ten users, and is tax included?"
- "Our comparison is from March. What's changed?"

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-market
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-market` in Claude Code or `$detach-product-market` in Codex.

### How it works

Your agent:

1. starts from the decision, and from what would tip it either way;
2. lists the real alternatives, including a spreadsheet, a person or doing nothing;
3. picks a few criteria, each tied to something your users need;
4. reads official pages first, and records prices with their currency, tax, billing period and country;
5. compares them, shows where others are better, then recommends a decision.

It keeps what a company claims apart from what someone has seen and what customers report. If it can't find something, it says so instead of writing "no".

It won't create accounts, or get round a login or a blocked page: you get the address to open yourself. Reading pages requires web access.

Before you publish a comparison, ask a lawyer: comparative advertising is regulated, in France among other places.

A script finds cells without a source, incomplete prices and sources over 90 days old. It needs Node.js 20. It doesn't open the pages, so it can't tell whether a source is right.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
