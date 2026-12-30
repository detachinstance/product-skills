<img src="../../assets/detach-product-roadmap.svg" alt="" width="180">

# Detach-product-roadmap

[Français](#français) · [English](#english)

## Français

Votre agent vous aide à choisir ce que l’équipe fait en premier et à expliquer ce choix. Il part de votre objectif et du temps réellement disponible, puis dit clairement ce qui ne sera pas fait.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-roadmap.jpg"><img src="../../assets/exemples/detach-product-roadmap.webp" alt="Une feuille de route en trois colonnes" width="600"></picture>

Un développeur part en mai : l’export passe dans la colonne suivante.

### Exemples de demandes

- « Classe ces douze idées pour le prochain trimestre, on est deux développeurs. »
- « Un développeur part en mai. Qu’est-ce que ça change dans la feuille de route ? »
- « Le commercial veut une date pour l’appli mobile. Aide-moi à lui dire non. »
- « Fais une version pour nos clients, sans rien promettre. »

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-roadmap
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-roadmap` dans Claude Code ou `$detach-product-roadmap` dans Codex.

### Déroulement

Votre agent :

1. rappelle l’objectif et calcule le temps disponible, une fois retirés le support et les absences ;
2. réunit les idées, les demandes, les dettes techniques et les obligations, puis fusionne les doublons ;
3. met à part ce qui est dû à une date précise, comme une loi ou un contrat signé ;
4. compare le reste avec des fourchettes et cherche l’hypothèse qui changerait le choix ;
5. répartit les sujets : maintenant, ensuite, plus tard ou pas du tout, avec une raison pour chacun.

Une date n’apparaît que si un engagement existe. Les estimations viennent de votre équipe : s’il en manque une, votre agent le signale et ne l’invente pas.

La même feuille de route peut avoir trois versions : complète pour l’équipe, une page au maximum pour la direction, et une page pour les clients qui ne promet rien d’incertain. Rien n’est envoyé ni publié sans votre accord.

Un script refait le calcul avec les valeurs basses et hautes de vos fourchettes, puis indique celles qui changent le choix. Il nécessite Node.js 20. Il ne vérifie pas si vos fourchettes sont justes.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent helps you choose what the team does first, and explain why. It starts from your goal and the time you really have, and it's clear about what won't get done.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-roadmap.jpg"><img src="../../assets/exemples/detach-product-roadmap.webp" alt="A roadmap in three columns" width="600"></picture>

A developer leaves in May, so the export feature moves to the next column. The text in the picture is in French.

### Things to ask

- "We have three engineers and twenty requests. What comes first?"
- "Our scores put exports first by one point. Can I trust that?"
- "Our text message provider is closing its service in March. Update the roadmap."
- "Write to our biggest customer: we can't promise June."

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-roadmap
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-roadmap` in Claude Code or `$detach-product-roadmap` in Codex.

### How it works

Your agent:

1. starts from the goal and works out how much time is left after support and absences;
2. gathers ideas, requests, technical debt and obligations, and merges duplicates;
3. sets aside anything owed by a fixed date, such as a signed contract or a change in the law;
4. compares the rest using ranges, and finds the assumption that would change the choice;
5. sorts every item into now, next, later or not at all, with a reason.

Dates appear only where a commitment exists. Estimates come from your team. If one is missing, the agent says so and doesn't make one up.

You can ask for three versions of the same roadmap: the full one for the team, a page at most for management, and one for customers that promises nothing uncertain. Nothing is sent or published without your approval.

A script reruns the numbers at the low and high ends of your ranges and lists the values that change the choice. It needs Node.js 20, and it can't tell whether your ranges are right.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
