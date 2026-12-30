<img src="../../assets/detach-product-interviews.svg" alt="" width="180">

# Detach-product-interviews

[Français](#français) · [English](#english)

## Français

Votre agent prépare vos entretiens avec des utilisateurs, puis analyse les transcriptions. Chaque constat s’appuie sur des citations exactes, avec leur emplacement dans le texte.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-interviews.jpg"><img src="../../assets/exemples/detach-product-interviews.webp" alt="Une question d’entretien corrigée et une fiche de réponses" width="600"></picture>

Une question qui soufflait la réponse est remplacée. Ce que répond le client est classé dans les faits.

### Exemples de demandes

- « Prépare mes entretiens avec des clients qui ont résilié. »
- « Voici six transcriptions : qu’est-ce qu’ils ont vraiment dit sur l’export ? »
- « Que faut-il dire aux participants avant d’enregistrer un appel ? »
- « Vérifie cette synthèse, certaines citations me semblent inventées. »

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-interviews
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-interviews` dans Claude Code ou `$detach-product-interviews` dans Codex.

### Déroulement

Avant les entretiens, votre agent :

1. précise la décision à prendre et ce qui pourrait la changer ;
2. propose les personnes à rencontrer et signale celles que ce choix laisse de côté ;
3. rédige l’invitation, puis le texte à lire pour demander l’accord et l’autorisation d’enregistrer ;
4. prépare des questions sur des faits vécus plutôt que sur des intentions.

Après les entretiens, votre agent :

1. relève ce que chacun a fait, pense, promet ou rapporte ;
2. compte les personnes, et non le nombre de fois où un sujet revient ;
3. conserve les contradictions et les avis isolés ;
4. indique ce que les entretiens ne prouvent pas, puis ce qu’il reste à décider ou à vérifier.

Par défaut, la synthèse ne contient ni nom ni coordonnées. La liste qui relie chaque code à une personne est enregistrée dans un fichier séparé, à garder pour vous. Une citation peut malgré tout trahir son auteur : relisez la synthèse avant de la partager.

Un script compare les citations aux transcriptions, mot pour mot, et vérifie le nombre de personnes. Il nécessite Node.js 20 et des transcriptions au format texte. Il ne vérifie pas si une citation justifie la conclusion qu’on en tire.

Le skill renvoie aux textes officiels sur l’enregistrement et les données personnelles. Il ne remplace pas un avis juridique.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent prepares your user interviews, then works out what people really said. Every finding comes with exact quotes and where to find them in the transcript.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-interviews.jpg"><img src="../../assets/exemples/detach-product-interviews.webp" alt="A corrected interview question and a sheet of answers" width="600"></picture>

A question that hinted at its own answer is replaced. The customer’s reply is filed as a fact. The text in the picture is in French.

### Things to ask

- "Get me ready to interview customers who cancelled."
- "Here are six transcripts. What did people actually say about the export?"
- "What do I need to tell people before I record a call?"
- "Check this summary. I think some of the quotes are made up."

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-interviews
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-interviews` in Claude Code or `$detach-product-interviews` in Codex.

### How it works

Before the interviews, your agent:

1. pins down the decision, and what could change it;
2. suggests who to meet, and says who that leaves out;
3. writes the invitation and the words to read aloud when you ask for consent and permission to record;
4. prepares questions about things that happened, not about what people might do.

After the interviews, your agent:

1. separates what each person did, thinks, promises or says about others;
2. counts people, not mentions;
3. keeps the contradictions and the lone voices;
4. says what the interviews can't prove, and what to decide or check next.

Names and contact details are left out by default. The list of who is who goes in a separate file for you to keep private. A quote can still give someone away, so read the findings before you share them.

A script compares each quote with the transcripts, word for word, and checks the counts of people. It needs Node.js 20 and transcripts saved as text. It can't tell whether a quote supports the conclusion drawn from it.

The skill links to official sources on recording and personal data. It doesn't replace legal advice.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
