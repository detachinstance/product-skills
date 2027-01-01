<img src="../../assets/detach-product-market.svg" alt="" width="180">

# Detach-product-market

[Français](#français) · [English](#english)

## Français

Votre agent compare votre produit aux autres options de vos clients pour vous aider à prendre une décision. Chaque affirmation renvoie à une source et à sa date de lecture.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-market.jpg"><img src="../../assets/exemples/detach-product-market.webp" alt="Chaque case indique sa source. Sans source fiable, elle reste « à vérifier »." width="600"></picture>

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-market
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-market` dans Claude Code ou `$detach-product-market` dans Codex.

### Tout ce que vous pouvez demander

#### Comparer pour décider

<img src="../../assets/exemples/detach-product-market-1.webp" alt="Trois réponses à la question « Et si vos clients n’avaient pas votre produit ? » : un tableur, un concurrent ou rien." width="480">

- Comparer votre produit à trois à cinq alternatives et recommander une décision<br><em>« Compare-nous à nos deux concurrents, on décide jeudi si on augmente nos prix. »</em>
- Fixer avant les recherches ce qui ferait pencher la décision
- Lister ce que vos clients utilisent à la place, même un tableur<br><em>« Qu’utilisent nos clients à la place de notre appli ? »</em>
- Trouver un concurrent que vous n’aviez pas cité
- Choisir trois à sept critères liés aux besoins de vos utilisateurs
- Montrer où les autres sont meilleurs, et pour qui
- Dire pour chaque différence s’il faut suivre, répondre autrement ou laisser<br><em>« Faut-il les suivre sur l’offre gratuite ? »</em>
- Indiquer les faits qui renverseraient la recommandation
- Proposer une à trois actions, chacune avec un responsable

#### Vérifier un prix ou une affirmation

<img src="../../assets/exemples/detach-product-market-2.webp" alt="Un ticket : 12 € affichés, pour 10 personnes, sur 12 mois, avec 20 % de TVA. Le coût réel est de 1 728 € par an." width="480">

- Relever un tarif avec sa devise, ses taxes, sa période et son pays<br><em>« Combien coûte ce concurrent pour dix personnes, taxes comprises ? »</em>
- Calculer le coût complet pour un client type
- Vérifier une affirmation entendue sur un concurrent<br><em>« Est-ce vrai que tout le monde propose un essai de 30 jours ? »</em>
- Distinguer les promesses de l’entreprise, les constats et les avis de clients
- Compter les avis de clients qui signalent un même problème<br><em>« De quoi leurs clients se plaignent-ils le plus ? »</em>
- Écrire « non trouvé » plutôt que « non » en l’absence de preuve
- Conserver l’adresse, la date de lecture et les mots exacts de chaque source

#### Relire, mettre à jour ou publier

<img src="../../assets/exemples/detach-product-market-3.webp" alt="Une page « Nous contre eux » relue ligne par ligne : une ligne à garder, une à corriger, une à retirer." width="480">

- Mettre à jour un comparatif et dire si la décision tient toujours<br><em>« Notre comparatif date de mars : qu’est-ce qui a changé ? »</em>
- Garder la trace des anciens prix
- Fixer la date ou l’événement qui appelle une nouvelle vérification
- Relire un comparatif sans le modifier, erreurs les plus graves en premier<br><em>« Ce comparatif est-il juste ? »</em>
- Vérifier une page publique ligne par ligne : garder, corriger ou retirer<br><em>« Relis cette page “nous contre eux” avant sa mise en ligne. »</em>
- Préparer les points à soumettre à un juriste avant publication

### Ce qu’il contrôle

- Cases vides ou sans source, et « non » sans preuve
- Prix sans période ou sans mention des taxes
- Sources sans date, non ouvertes, absentes de la liste ou jamais utilisées
- Sources lues il y a plus de 90 jours (durée réglable)
- Sections oubliées, comme « Là où les autres sont meilleurs »

### Déroulement

Votre agent :

1. part de la décision à prendre et de ce qui la ferait pencher d’un côté ou de l’autre ;
2. recense les vraies alternatives, y compris le tableur, une personne qui s’en charge ou ne rien faire ;
3. retient quelques critères, chacun lié à un besoin de vos utilisateurs ;
4. consulte d’abord les pages officielles et relève les prix avec leur devise, leurs taxes, leur période et leur pays ;
5. compare, montre aussi où les autres sont meilleurs, puis recommande une décision.

### À savoir avant de commencer

Il vous faut un agent qui a accès au web, pour lire les pages. Node.js 20 est facultatif : il sert au contrôle automatique.

- Ce skill n’estime pas la taille d’un marché et n’écrit pas d’argumentaire commercial.
- Votre agent ne crée pas de compte et ne contourne ni connexion ni page bloquée : il vous donne alors l’adresse à ouvrir.
- Avant de publier un comparatif, demandez l’avis d’un juriste : la publicité comparative est encadrée. Le skill ne résume que les règles françaises.
- Le contrôle n’ouvre pas les pages et ne sait donc pas si une source dit vrai.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent compares your product with whatever else your customers could use, so you can make a decision. Every claim points to a source and the date it was read.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-market-en.jpg"><img src="../../assets/exemples/detach-product-market-en.webp" alt="Every cell shows its source. Without a reliable one, it stays “unverified”." width="600"></picture>

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-market
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-market` in Claude Code or `$detach-product-market` in Codex.

### Everything you can ask for

#### Compare to make a decision

<img src="../../assets/exemples/detach-product-market-1-en.webp" alt="Three answers to “What if your customers didn’t have your product?”: a spreadsheet, a competitor or nothing." width="480">

- Compare your product with three to five alternatives and recommend a decision<br><em>“Compare us with our two competitors. We decide on Thursday whether to raise prices.”</em>
- Settle what would tip the decision before any research
- List what customers use instead, even a spreadsheet<br><em>“What do people use instead of our app?”</em>
- Find a competitor you hadn’t named
- Pick three to seven criteria tied to what your users need
- Show where others are better, and for whom
- Say whether to follow, answer differently or ignore each difference<br><em>“Should we follow them and launch a free plan?”</em>
- Say which facts would reverse the recommendation
- Suggest one to three actions, each with an owner

#### Check a price or a claim

<img src="../../assets/exemples/detach-product-market-2-en.webp" alt="A receipt: a €12 listed price, for 10 people, over 12 months, plus 20% VAT. The real cost is €1,728 a year." width="480">

- Record a price with its currency, tax, billing period and country<br><em>“How much does this competitor charge for ten users, and is tax included?”</em>
- Work out the full cost for a typical customer
- Check something you heard about a competitor<br><em>“Is it true that everyone offers a 30-day trial?”</em>
- Keep company claims apart from first-hand observations and customer reports
- Count the customer reviews that report the same problem<br><em>“What do their customers complain about most?”</em>
- Write “not found” instead of “no” when there is no proof
- Keep the address, date read and exact words of every source

#### Review, update or publish

<img src="../../assets/exemples/detach-product-market-3-en.webp" alt="An “Us versus them” page checked line by line: one line to keep, one to update, one to remove." width="480">

- Update a comparison and say whether the decision still holds<br><em>“Our comparison is from March. What’s changed?”</em>
- Keep a record of earlier prices
- Set the date or event that calls for another look
- Review a comparison without changing it, worst mistakes first<br><em>“Is this comparison right?”</em>
- Check a public page line by line: keep, correct or remove<br><em>“Check this ‘us versus them’ page before it goes live.”</em>
- Prepare the points for a lawyer to check before publication

### What it checks

- Empty cells, cells without a source, and “no” without proof
- Prices with no billing period or no word on tax
- Sources that are undated, never opened, not in the list or never used
- Sources read over 90 days ago (you can change the limit)
- Missing sections, such as “Where others are better”

### How it works

Your agent:

1. starts from the decision, and from what would tip it either way;
2. lists the real alternatives, including a spreadsheet, a person or doing nothing;
3. picks a few criteria, each tied to something your users need;
4. reads official pages first, and records prices with their currency, tax, billing period and country;
5. compares them, shows where others are better, then recommends a decision.

### Before you start

You’ll need an agent with web access, to read the pages. Node.js 20 is optional: it runs the automatic check.

- This skill doesn’t estimate market size or write sales copy.
- Your agent won’t create accounts or get round a login or a blocked page: it gives you the address to open yourself.
- Before you publish a comparison, ask a lawyer: comparative advertising is regulated. The skill only summarises the French rules.
- The check doesn’t open the pages, so it can’t tell whether a source is right.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
