<img src="../../assets/detach-product-context.svg" alt="" width="180">

# Detach-product-context

[Français](#français) · [English](#english)

## Français

Votre agent rassemble sur une page l’essentiel de votre produit : à qui il s’adresse, votre vocabulaire, vos objectifs, vos limites. Chacun la lit avant de travailler, et vous n’avez plus à tout réexpliquer.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-context.jpg"><img src="../../assets/exemples/detach-product-context.webp" alt="Les informations éparses trouvent leur place. Le budget manque, et la page le dit." width="600"></picture>

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-context
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-context` dans Claude Code ou `$detach-product-context` dans Codex.

### Tout ce que vous pouvez demander

#### Réunir les faits sur une page

<img src="../../assets/exemples/detach-product-context-1.webp" alt="Des notes, un site web et une interface alimentent une seule page, product.md, avec les objectifs, les utilisateurs et les mots." width="480">

- Créer une page de référence à partir des notes, de l’interface et du site<br><em>« Crée un product.md à partir de ce projet. »</em>
- Décrire chaque groupe d’utilisateurs et ce qui complique son travail
- Choisir un seul mot par chose et lister ceux à éviter<br><em>« On dit “client”, “membre” ou “abonné” ? »</em>
- Noter les objectifs, les mesures actuelles et les limites du produit
- Indiquer la source de chaque fait, avec sa date
- Signaler ce qui est supposé ou manquant, et comment le vérifier
- Repérer deux informations contradictoires et vous demander de trancher<br><em>« On a 40 sites ou 31 ? Les documents ne disent pas pareil. »</em>
- Signaler les lignes confidentielles si d’autres personnes ont accès au projet
- Renvoyer vers les documents détaillés et dire ce que chacun contient
- Rédiger une page par produit quand le projet en contient plusieurs

#### Garder la page à jour

<img src="../../assets/exemples/detach-product-context-2.webp" alt="L’ancien chiffre, 11 parcelles vides, est barré. Le nouveau, 7, le remplace avec sa source datée." width="480">

- Relire une page existante et proposer les lignes exactes à modifier<br><em>« Notre product.md est-il encore à jour ? »</em>
- Numéroter les changements pour que vous puissiez accepter ou refuser chacun
- Retrouver les objectifs dont la date est passée
- Inscrire une décision durable, avec sa date et sa raison<br><em>« On abandonne les rappels par SMS : note-le. »</em>
- Retrouver les autres lignes touchées par une décision
- Tenir à part un journal des décisions, si l’équipe le souhaite<br><em>« On veut garder l’historique de nos décisions. »</em>
- Signaler les autres fichiers qui contredisent la page

#### Faire lire la page par les agents

<img src="../../assets/exemples/detach-product-context-3.webp" alt="À la question « Comment appelle-t-on nos clients ici ? », l’agent répond « Adhérents » et cite product.md." width="480">

- Proposer la ligne qui demande à Claude Code et Codex de lire la page<br><em>« Fais en sorte que Claude Code et Codex lisent cette page. »</em>
- Indiquer où placer cette ligne dans votre projet
- Repérer un fichier d’instructions qui en masque un autre<br><em>« Codex ne lit pas notre page, pourquoi ? »</em>
- Donner une question test pour confirmer que la page est lue

### Ce qu’il contrôle

- Faits sans source, sources sans année ou de plus de 12 mois
- Page non mise à jour depuis plus de 6 mois et objectifs dont la date est passée
- Liens rompus vers les fichiers du projet, ou valables sur un seul ordinateur
- Ce qui ressemble à un mot de passe, une clé d’accès, un e-mail ou un téléphone
- Titres ou colonnes hors format, sections vides et page de plus de 600 mots

### Déroulement

Votre agent :

1. parcourt les documents du projet, les textes de l’interface et votre site ;
2. relève les contradictions, par exemple deux chiffres différents pour la même chose, et vous demande de trancher ;
3. rédige `product.md`, une page où chaque fait est suivi de sa source ;
4. vous signale ce qui est confidentiel si d’autres personnes ont accès au projet ;
5. vous montre le texte et attend votre accord avant de l’enregistrer.

Si vous lui demandez d’avancer sans vous, il crée la page et indique les points à vérifier.

Claude Code et Codex n’ouvrent pas `product.md` d’eux-mêmes : il faut une ligne dans `CLAUDE.md` ou `AGENTS.md`.

### À savoir avant de commencer

Il vous faut Node.js 20 pour le contrôle automatique. Le reste fonctionne sans. [GitHub CLI](https://cli.github.com) est facultatif : il permet à votre agent de savoir si le projet est public.

- Votre agent ne modifie jamais une page existante sans votre accord.
- Le contrôle ne dit pas si un fait est exact, n’ouvre pas les liens vers des sites web et ne reconnaît pas les noms de personnes.
- La ligne ajoutée pour Claude Code et Codex les guide, sans les obliger à lire la page.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent puts the key facts about your product on one page: who uses it, the words you use, your goals and your limits. People and agents read it before they start, so you don’t have to explain everything again.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-context-en.jpg"><img src="../../assets/exemples/detach-product-context-en.webp" alt="Scattered facts find their place. The budget is missing, and the page says so." width="600"></picture>

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-context
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-context` in Claude Code or `$detach-product-context` in Codex.

### Everything you can ask for

#### Put the facts on one page

<img src="../../assets/exemples/detach-product-context-1-en.webp" alt="Notes, a website and an interface feed a single page, product.md, with goals, users and words." width="480">

- Write a one-page reference from your notes, interface and website<br><em>“Write a product.md from what’s in this project.”</em>
- Describe each group of users and what makes their work hard
- Settle on one word for each thing and list the ones to avoid<br><em>“Do we say customer, member or subscriber?”</em>
- Record the product’s goals, current figures and limits
- Give the source of every fact, with its date
- Flag what is assumed or missing, and how to check it
- Spot facts that contradict each other and ask you which is right<br><em>“Do we have 40 sites or 31? Our documents disagree.”</em>
- Point out confidential lines if outsiders can see the project
- Link to the detailed documents and say what each one holds
- Write one page per product when a project holds several

#### Keep the page up to date

<img src="../../assets/exemples/detach-product-context-2-en.webp" alt="The old figure, 11 empty plots, is crossed out. The new one, 7, replaces it with a dated source." width="480">

- Review an existing page and suggest the exact lines to change<br><em>“Is our product.md still right?”</em>
- Number the changes so you can accept or refuse each one
- Find goals whose date has passed
- Record a lasting decision, with its date and reason<br><em>“We’ve dropped text reminders. Add that.”</em>
- Find the other lines a decision affects
- Keep a separate log of decisions, if the team wants one<br><em>“We want to keep a history of our decisions.”</em>
- List the other files that contradict the page

#### Get agents to read the page

<img src="../../assets/exemples/detach-product-context-3-en.webp" alt="Asked “What do we call our customers here?”, the agent answers “Members” and names product.md as its source." width="480">

- Suggest the line that tells Claude Code and Codex to read the page<br><em>“Get Claude Code and Codex to read this page.”</em>
- Tell you where that line goes in your project
- Spot an instruction file that hides another one<br><em>“Why isn’t Codex reading our page?”</em>
- Give you a test question to confirm the page is being read

### What it checks

- Facts without a source, sources with no year or over 12 months old
- A page not updated for over 6 months, and goals whose date has passed
- Broken links to project files, and links that only work on one computer
- Anything that looks like a password, access key, email address or phone number
- Headings or columns that don’t match the format, empty sections and pages over 600 words

### How it works

Your agent:

1. reads the project’s documents, the text in the interface and your website;
2. looks for contradictions, such as two figures for the same thing, and asks you which is right;
3. writes `product.md`, a single page that gives the source of every fact;
4. points out anything confidential if people outside your team can see the project;
5. shows you the page and waits for your go-ahead before saving it.

If you ask it to go ahead without you, it creates the page and marks what still needs checking.

Claude Code and Codex don’t open `product.md` on their own. They need a line in `CLAUDE.md` or `AGENTS.md`.

### Before you start

You’ll need Node.js 20 for the automatic check. Everything else works without it. The [GitHub CLI](https://cli.github.com) is optional: it lets your agent find out whether the project is public.

- Your agent never changes an existing page without your approval.
- The check can’t tell whether a fact is right, doesn’t open links to websites and doesn’t recognise people’s names.
- The line added for Claude Code and Codex guides them but can’t force them to read the page.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
