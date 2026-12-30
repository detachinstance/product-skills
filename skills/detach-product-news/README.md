<img src="../../assets/detach-product-news.svg" alt="" width="180">

# Detach-product-news

[Français](#français) · [English](#english)

## Français

Votre agent annonce ce qui a changé dans votre produit : notes de version pour vos utilisateurs, point d’avancement pour l’équipe ou la direction, message en cas de retard ou d’incident. Il vérifie que chaque nouveauté est bien disponible avant d’en parler, et ne cache pas les mauvaises nouvelles.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-news.jpg"><img src="../../assets/exemples/detach-product-news.webp" alt="Une nouveauté et les trois textes qui l’annoncent" width="600"></picture>

Une nouveauté donne une note de version, un e-mail et un post.

### Exemples de demandes

- « Rédige les notes de la version 3.2 à partir des commits. »
- « Prépare aussi le texte pour l’App Store et Google Play. »
- « Fais le point d’avancement du projet pour le comité de vendredi. »
- « On ne tiendra pas la date de mars : écris le message aux clients qui attendent. »

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-news
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-news` dans Claude Code ou `$detach-product-news` dans Codex.

### Déroulement

Pour des notes de version, votre agent :

1. relève les changements dans les commits, les tickets ou votre liste ;
2. trie ce qu’il faut annoncer, ce qui doit attendre et ce qui ne concerne que l’équipe ;
3. cherche la preuve que chaque nouveauté est en ligne, et pour qui ;
4. place en premier ce que vos utilisateurs doivent faire, avec la date limite ;
5. rédige les notes, puis les versions courtes que vous avez demandées.

Pour un point d’avancement, il reprend le précédent : une date décalée, un risque oublié ou une demande sans réponse réapparaît dans le nouveau. L’état du projet s’appuie sur des chiffres, pas sur une liste de tâches.

Pour un retard ou un incident, il sépare ce que vous savez de ce que vous ignorez encore, et adapte le message à chaque groupe de lecteurs.

Rien n’est envoyé ni publié sans votre accord sur le texte exact.

Un script compare les notes avec l’historique Git, sans rien y modifier. Il signale un commit oublié, une nouveauté sans preuve ou un texte trop long pour les stores. Il nécessite Node.js 20, et ne peut pas dire si la preuve est exacte.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent tells people what changed in your product: release notes for users, a progress update for your team or management, a message when something is late or broken. It checks that a feature is really available before announcing it, and it doesn't bury bad news.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-news.jpg"><img src="../../assets/exemples/detach-product-news.webp" alt="A new feature and the three texts that announce it" width="600"></picture>

One new feature becomes a release note, an email and a post. The text in the picture is in French.

### Things to ask

- "Write the release notes for 3.2 from the commits."
- "I need the What's New text for the App Store and Google Play too."
- "Write this month's update for the management committee."
- "Invoices went out twice this morning. What do we tell customers?"

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-news
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-news` in Claude Code or `$detach-product-news` in Codex.

### How it works

For release notes, your agent:

1. lists the changes from your commits, tickets or notes;
2. sorts them into what to announce, what has to wait and what only matters to the team;
3. looks for proof that each feature is live, and for whom;
4. puts anything users have to do first, with its deadline;
5. writes the notes, then the short versions you asked for.

For a progress update, it starts from the last one. If a date has moved, a risk has gone quiet or a request was never answered, the new update says so. The state of the project rests on figures, not on a list of tasks.

For a delay or an incident, it separates what you know from what you don't know yet, and writes a message for each group of readers.

Nothing is sent or published until you've approved the exact text.

A script compares the notes with your Git history without changing it. It finds forgotten commits, features announced without proof and texts too long for the app stores. It needs Node.js 20, and it can't tell whether the proof is right.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
