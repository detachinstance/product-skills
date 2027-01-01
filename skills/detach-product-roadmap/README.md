<img src="../../assets/detach-product-roadmap.svg" alt="" width="180">

# Detach-product-roadmap

[Français](#français) · [English](#english)

## Français

Votre agent vous aide à choisir ce que l’équipe fait en premier et à expliquer ce choix. Il part de votre objectif et du temps réellement disponible, puis dit clairement ce qui ne sera pas fait.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-roadmap.jpg"><img src="../../assets/exemples/detach-product-roadmap.webp" alt="Un développeur part en mai : l’export passe dans la colonne suivante." width="600"></picture>

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-roadmap
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-roadmap` dans Claude Code ou `$detach-product-roadmap` dans Codex.

### Tout ce que vous pouvez demander

#### Choisir ce qui passe en premier

<img src="../../assets/exemples/detach-product-roadmap-1.webp" alt="Neuf semaines disponibles, occupées par le contrat, les relances et le paiement. L’appli mobile, 12 semaines, n’entre pas." width="480">

- Classer idées, demandes, dettes techniques et obligations selon un seul objectif<br><em>« Classe ces douze idées pour le prochain trimestre. »</em>
- Calculer le temps disponible, une fois retirés le support et les absences<br><em>« On est deux développeurs : combien de temps reste-t-il ? »</em>
- Retrouver le problème derrière chaque solution demandée
- Fusionner les demandes qui visent le même problème
- Mettre à part ce qui est dû à une date, comme un contrat<br><em>« Notre fournisseur de SMS ferme en mars : revois la feuille de route. »</em>
- Calculer le dernier jour pour commencer une obligation
- Dire ce qui se passe si un sujet attend trois mois
- Répartir les sujets : maintenant, ensuite, plus tard ou pas du tout
- Expliquer chaque refus et le fait qui rouvrirait la question

#### Tester la solidité d’un ordre

<img src="../../assets/exemples/detach-product-roadmap-2.webp" alt="Les gains attendus de l’export et des rappels se recouvrent : ils sont trop proches pour trancher. Le thème est loin derrière." width="480">

- Comparer le gain attendu et la charge avec des valeurs basses et hautes
- Trouver l’hypothèse qui changerait le choix<br><em>« Qu’est-ce qui pourrait changer cet ordre ? »</em>
- Dire ce que vaut un score de priorité existant<br><em>« L’export est premier d’un point : c’est fiable ? »</em>
- Signaler les sujets trop proches pour être départagés
- Repérer ce qu’un score oublie : obligation, dépendance, travail commencé
- Proposer la vérification la moins coûteuse avant un gros chantier

#### Présenter la feuille de route

<img src="../../assets/exemples/detach-product-roadmap-3.webp" alt="La même feuille de route en trois longueurs : complète pour l’équipe, plus courte pour la direction, quelques lignes pour les clients." width="480">

- Rédiger la version complète pour l’équipe, avec le détail des choix
- Résumer le choix pour la direction, en une page au maximum<br><em>« Fais-en une demi-page pour le comité de jeudi. »</em>
- Écrire une page pour les clients sans promesse incertaine<br><em>« Fais une version pour nos clients, sans rien promettre. »</em>
- Dire à la direction ce que changerait une personne de plus

#### Refuser une demande ou réviser le plan

<img src="../../assets/exemples/detach-product-roadmap-4.webp" alt="Une réponse en trois parties : pas en juin, parce que les rappels passent avant, à revoir si dix clients le demandent." width="480">

- Refuser ou repousser une demande en quatre à huit phrases<br><em>« Le commercial veut une date pour l’appli mobile : aide-moi à lui dire non. »</em>
- Corriger une promesse faite trop vite à un client<br><em>« Écris à notre plus gros client : on ne peut pas promettre juin. »</em>
- Montrer ce qu’il faudrait arrêter pour accepter une demande
- Mettre à jour la feuille de route quand un fait change<br><em>« Un développeur part en mai : qu’est-ce que ça change ? »</em>
- Choisir de finir, réduire ou arrêter un travail commencé
- Lister ce qui a bougé, avec la raison
- Lister les personnes à prévenir et préparer les messages

### Ce qu’il contrôle

- Si le choix reste le même avec les valeurs basses et hautes
- Les valeurs qui font entrer ou sortir un sujet
- Si les obligations dépassent à elles seules le temps disponible
- Les sujets impossibles à comparer, faute de gain ou d’estimation

### Déroulement

Votre agent :

1. rappelle l’objectif et calcule le temps disponible, une fois retirés le support et les absences ;
2. réunit les idées, les demandes, les dettes techniques et les obligations, puis fusionne les doublons ;
3. met à part ce qui est dû à une date précise, comme une loi ou un contrat signé ;
4. compare le reste avec des fourchettes et cherche l’hypothèse qui changerait le choix ;
5. répartit les sujets : maintenant, ensuite, plus tard ou pas du tout, avec une raison pour chacun.

### À savoir avant de commencer

Il vous faut les estimations de votre équipe pour comparer les sujets. Node.js 20 est facultatif : il sert au calcul automatique.

- Votre agent n’invente pas d’estimation : s’il en manque une, il le signale.
- Une date n’apparaît que si un engagement existe.
- Le calcul ne vérifie pas si vos valeurs basses et hautes sont justes. Il ignore aussi qui peut faire quoi et les gains qui se recouvrent.
- Votre agent n’envoie et ne publie rien sans votre accord.
- Ce skill ne suit pas le travail quotidien de l’équipe.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent helps you choose what the team does first, and explain why. It starts from your goal and the time you really have, and it’s clear about what won’t get done.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-roadmap-en.jpg"><img src="../../assets/exemples/detach-product-roadmap-en.webp" alt="A developer is leaving in May, so the export feature moves to the next column." width="600"></picture>

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-roadmap
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-roadmap` in Claude Code or `$detach-product-roadmap` in Codex.

### Everything you can ask for

#### Choose what comes first

<img src="../../assets/exemples/detach-product-roadmap-1-en.webp" alt="Nine weeks available, taken up by the contract, reminders and payment. The mobile app, at 12 weeks, doesn’t fit." width="480">

- Order ideas, requests, technical debt and obligations against one goal<br><em>“We have twenty requests. What comes first?”</em>
- Work out the time left after support and absences<br><em>“There are two of us. How much time do we really have?”</em>
- Find the problem behind each requested solution
- Merge requests that address the same problem
- Set aside what is owed by a date, such as a contract<br><em>“Our text message provider is closing in March. Update the roadmap.”</em>
- Work out the last day to start on an obligation
- Say what happens if an item waits three months
- Sort items into now, next, later or not at all
- Explain each refusal and the fact that would reopen it

#### Test how solid an order is

<img src="../../assets/exemples/detach-product-roadmap-2-en.webp" alt="The expected gains of export and reminders overlap, so they’re too close to call. The theme is far behind." width="480">

- Compare expected gain and effort using low and high values
- Find the assumption that would change the choice<br><em>“What could change this order?”</em>
- Say how far you can trust an existing priority score<br><em>“Exports come first by one point. Can I trust that?”</em>
- Point out items too close to separate
- Spot what a score misses: obligations, dependencies, work already begun
- Suggest the cheapest check before a large piece of work

#### Present the roadmap

<img src="../../assets/exemples/detach-product-roadmap-3-en.webp" alt="The same roadmap at three lengths: full for the team, shorter for management, a few lines for customers." width="480">

- Write the full version for the team, with the reasoning behind each choice
- Sum up the choice for management in one page at most<br><em>“Make it half a page for Thursday’s board.”</em>
- Write a customer page that promises nothing uncertain<br><em>“Write a version for customers that promises nothing.”</em>
- Tell management what one more person would change

#### Turn down a request or revise the plan

<img src="../../assets/exemples/detach-product-roadmap-4-en.webp" alt="A reply in three parts: not in June, because reminders come first, and a fresh look if ten customers ask." width="480">

- Turn down or postpone a request in four to eight sentences<br><em>“Sales want a date for the mobile app. Help me say no.”</em>
- Correct a promise someone made to a customer too soon<br><em>“Write to our biggest customer: we can’t promise June.”</em>
- Show what would have to stop to say yes to a request
- Update the roadmap when a fact changes<br><em>“An engineer leaves in May. What does that change?”</em>
- Decide whether to finish, reduce or stop work already begun
- List what moved, and why
- List who needs to be told and draft the messages

### What it checks

- Whether the choice stays the same at the low and high values
- The values that bring an item in or push one out
- Whether the obligations alone exceed the time available
- Items that can’t be compared because a gain or an estimate is missing

### How it works

Your agent:

1. starts from the goal and works out how much time is left after support and absences;
2. gathers ideas, requests, technical debt and obligations, and merges duplicates;
3. sets aside anything owed by a fixed date, such as a signed contract or a change in the law;
4. compares the rest using ranges, and finds the assumption that would change the choice;
5. sorts every item into now, next, later or not at all, with a reason.

### Before you start

You’ll need your team’s estimates to compare items. Node.js 20 is optional: it runs the automatic calculation.

- Your agent doesn’t make up estimates: if one is missing, it says so.
- Dates appear only where a commitment exists.
- The calculation can’t tell whether your low and high values are right. It also ignores who can do what, and gains that overlap.
- Your agent sends and publishes nothing without your approval.
- This skill doesn’t track the team’s day-to-day work.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
