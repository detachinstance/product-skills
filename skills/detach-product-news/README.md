<img src="../../assets/detach-product-news.svg" alt="" width="180">

# Detach-product-news

[Français](#français) · [English](#english)

## Français

Votre agent annonce ce qui a changé dans votre produit : notes de version pour vos utilisateurs, point d’avancement pour l’équipe ou la direction, message en cas de retard ou d’incident. Il vérifie que chaque nouveauté est bien disponible avant d’en parler, et ne cache pas les mauvaises nouvelles.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-news.jpg"><img src="../../assets/exemples/detach-product-news.webp" alt="Une nouveauté donne une note de version, un e-mail et un message dans l’appli." width="600"></picture>

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-news
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-news` dans Claude Code ou `$detach-product-news` dans Codex.

### Tout ce que vous pouvez demander

#### Annoncer une nouvelle version

<img src="../../assets/exemples/detach-product-news-1.webp" alt="Les notes de la version 2.4 commencent par ce qu’il faut faire avant le 30 juin, puis donnent une nouveauté et une correction." width="480">

- Rédiger des notes de version à partir des commits, tickets ou d’une liste<br><em>« Rédige les notes de la version 3.2 à partir des commits. »</em>
- Trier ce qu’il faut annoncer, faire attendre ou garder pour l’équipe
- Chercher la preuve que chaque nouveauté est en ligne, et pour qui<br><em>« Cette nouveauté est-elle vraiment disponible pour tous ? »</em>
- Placer en premier ce que les utilisateurs doivent faire, avec la date
- Expliquer une correction : le défaut, les personnes touchées, ce qui reste
- Écrire les textes pour l’App Store et Google Play<br><em>« Prépare aussi le texte pour l’App Store et Google Play. »</em>
- Écrire un court message pour l’appli, avec un seul bouton
- Écrire l’e-mail d’annonce, avec l’action et sa date dans l’objet
- Écrire un texte par plateforme et dire quand le publier
- Annoncer une correction de sécurité sans expliquer comment exploiter la faille
- Tenir un journal des versions pour développeurs, sur demande

#### Faire un point d’avancement

<img src="../../assets/exemples/detach-product-news-2.webp" alt="Le projet est à risque : l’ouverture prévue le 4 mai est décalée au 1er juin." width="480">

- Résumer l’avancement en environ 400 mots, pour l’équipe ou la direction<br><em>« Fais le point du projet pour le comité de vendredi. »</em>
- Retrouver les dates, risques et demandes oubliés depuis le dernier point<br><em>« Qu’avions-nous promis la dernière fois ? »</em>
- Juger l’état : en bonne voie, à risque ou compromis, avec la raison
- Dire ce que vous attendez de chacun, et pour quand
- Signaler un chiffre trompeur, comme un essai sur deux sites<br><em>« Ces chiffres prouvent-ils que le projet avance ? »</em>

#### Annoncer une mauvaise nouvelle

<img src="../../assets/exemples/detach-product-news-3.webp" alt="Un message pendant une panne : les prêts ne se terminent pas depuis 8 h 10, la cause est inconnue, le prochain message est à 10 h 30." width="480">

- Annoncer un retard, avec l’ancienne et la nouvelle date<br><em>« On ne tiendra pas la date de mars : écris aux clients. »</em>
- Écrire le message à diffuser pendant une panne<br><em>« Le service est en panne : que dit-on aux clients ? »</em>
- Faire le bilan après un incident : durée, réparations, points à vérifier
- Séparer ce qui est sûr, ce qui est inconnu et ce qui est soupçonné<br><em>« Les factures sont parties deux fois ce matin : que dit-on aux clients ? »</em>
- Écrire un message pour chaque groupe de lecteurs
- Alerter sur une fuite de données et le délai européen de 72 heures

### Ce qu’il contrôle

- Changements du projet oubliés dans le tri, ou annoncés puis annulés
- Nouveautés annoncées sans preuve, ou sans dire pour qui
- Textes trop longs : 4 000 caractères pour l’App Store, 500 pour Google Play
- Paragraphes sans lien avec un changement, et changements à annoncer oubliés
- Mots internes à l’équipe ou mise en forme que les stores n’affichent pas

### Déroulement

Pour des notes de version, votre agent :

1. relève les changements dans les commits, les tickets ou votre liste ;
2. trie ce qu’il faut annoncer, ce qui doit attendre et ce qui ne concerne que l’équipe ;
3. cherche la preuve que chaque nouveauté est en ligne, et pour qui ;
4. place en premier ce que vos utilisateurs doivent faire, avec la date limite ;
5. rédige les notes, puis les versions courtes que vous avez demandées.

Pour un point d’avancement, l’état du projet s’appuie sur des chiffres, pas sur une liste de tâches.

### À savoir avant de commencer

Il vous faut Node.js 20 pour le contrôle automatique des notes de version, et un projet Git pour retrouver les changements oubliés. Le reste fonctionne sans.

- Votre agent n’envoie et ne publie rien sans votre accord sur le texte exact.
- Le contrôle ne porte que sur les notes de version. Il lit l’historique Git sans le modifier et ne dit pas si une preuve est exacte.
- Ce skill n’écrit ni communiqué de presse ni publicité.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent tells people what changed in your product: release notes for users, a progress update for your team or management, a message when something is late or broken. It checks that a feature is really available before announcing it, and it doesn’t bury bad news.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-news-en.jpg"><img src="../../assets/exemples/detach-product-news-en.webp" alt="One new feature becomes a release note, an email and an in-app message." width="600"></picture>

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-news
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-news` in Claude Code or `$detach-product-news` in Codex.

### Everything you can ask for

#### Announce a new version

<img src="../../assets/exemples/detach-product-news-1-en.webp" alt="The notes for version 2.4 open with what to do before 30 June, then give one new feature and one fix." width="480">

- Write release notes from commits, tickets or a list<br><em>“Write the release notes for 3.2 from the commits.”</em>
- Sort what to announce, hold back or keep for the team
- Look for proof that each feature is live, and for whom<br><em>“Is this feature really live for everyone?”</em>
- Put what users have to do first, with the deadline
- Explain a fix: what was wrong, who was affected, what remains
- Write the text for the App Store and Google Play<br><em>“I need the App Store and Google Play text too.”</em>
- Write a short in-app message with a single button
- Write the announcement email, with the action and date in the subject
- Write one text per platform and say when to publish it
- Announce a security fix without revealing how to exploit the flaw
- Write a changelog for developers, on request

#### Write a progress update

<img src="../../assets/exemples/detach-product-news-2-en.webp" alt="The project is at risk: the opening planned for 4 May has moved to 1 June." width="480">

- Sum up progress in about 400 words, for the team or management<br><em>“Write this month’s update for the committee.”</em>
- Find dates, risks and requests that went quiet since the last update<br><em>“What did we promise last time?”</em>
- Judge the state: on track, at risk or off track, and why
- Say what you need from each person, and by when
- Flag a misleading figure, such as a trial at only two sites<br><em>“Do these figures show we’re making progress?”</em>

#### Break bad news

<img src="../../assets/exemples/detach-product-news-3-en.webp" alt="A message during an outage: loans can’t be closed since 8:10am, the cause isn’t known, the next message is at 10:30am." width="480">

- Announce a delay, with the old date and the new one<br><em>“We’ll miss the March date. Write to customers.”</em>
- Write the message to send during an outage<br><em>“The service is down. What do we tell customers?”</em>
- Report back after an incident: how long, what’s repaired, what to check
- Separate what is known, unknown and only suspected<br><em>“Invoices went out twice this morning. What do we tell customers?”</em>
- Write a message for each group of readers
- Warn about a data leak and the EU’s 72-hour deadline

### What it checks

- Project changes missing from the sorting table, or announced then undone
- Features announced without proof, or without saying for whom
- Texts that are too long: 4,000 characters for the App Store, 500 for Google Play
- Paragraphs tied to no change, and changes you meant to announce but left out
- Team jargon, or formatting the stores don’t display

### How it works

For release notes, your agent:

1. lists the changes from your commits, tickets or notes;
2. sorts them into what to announce, what has to wait and what only matters to the team;
3. looks for proof that each feature is live, and for whom;
4. puts anything users have to do first, with its deadline;
5. writes the notes, then the short versions you asked for.

For a progress update, the state of the project rests on figures, not on a list of tasks.

### Before you start

You’ll need Node.js 20 for the automatic check of release notes, and a Git project to find forgotten changes. Everything else works without them.

- Your agent sends and publishes nothing until you approve the exact text.
- The check covers release notes only. It reads your Git history without changing it, and can’t tell whether the proof is right.
- This skill doesn’t write press releases or advertising.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
