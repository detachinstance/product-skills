<img src="../../assets/detach-product-interviews.svg" alt="" width="180">

# Detach-product-interviews

[Français](#français) · [English](#english)

## Français

Votre agent prépare vos entretiens avec des utilisateurs, puis analyse les transcriptions. Chaque constat s’appuie sur des citations exactes, avec leur emplacement dans le texte.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-interviews.jpg"><img src="../../assets/exemples/detach-product-interviews.webp" alt="Une question qui soufflait la réponse est remplacée. Ce que répond le client est classé dans les faits." width="600"></picture>

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-interviews
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-interviews` dans Claude Code ou `$detach-product-interviews` dans Codex.

### Tout ce que vous pouvez demander

#### Préparer les entretiens

<img src="../../assets/exemples/detach-product-interviews-1.webp" alt="Un guide d’entretien en quatre étapes. Deux questions sur le passé portent une étoile, l’idée de l’équipe vient en dernier." width="480">

- Préciser la décision à prendre et les réponses qui la changeraient
- Chercher d’abord si vos données ou le support répondent déjà
- Proposer qui rencontrer, et combien de personnes par groupe<br><em>« Qui dois-je interroger sur les résiliations ? »</em>
- Signaler les personnes que ce choix laisse de côté
- Rédiger une ou deux questions pour sélectionner les participants
- Rédiger une invitation de moins de 100 mots<br><em>« Écris l’invitation pour nos anciens clients. »</em>
- Préparer un guide de deux pages au maximum, à garder sous les yeux<br><em>« Prépare mes entretiens avec des clients qui ont résilié. »</em>
- Reformuler une question qui souffle la réponse<br><em>« Ma question est-elle orientée ? »</em>
- Préparer les cinq lignes à noter après chaque entretien

#### Demander l’accord des participants

<img src="../../assets/exemples/detach-product-interviews-2.webp" alt="Deux réponses séparées : la personne accepte de participer et refuse d’être enregistrée. On prend alors des notes." width="480">

- Rédiger le texte à lire pour demander l’accord et l’autorisation d’enregistrer<br><em>« Que dire avant d’enregistrer un appel ? »</em>
- Séparer l’accord pour participer et l’accord pour être enregistré
- Lister ce que les participants doivent savoir avant l’entretien
- Donner les textes officiels sur l’enregistrement et les données personnelles, en Europe et aux États-Unis<br><em>« Peut-on enregistrer quelqu’un qui vit en France ? »</em>
- Signaler quand demander conseil avant d’inviter : mineurs, patients, salariés

#### Établir ce que les personnes ont dit

<img src="../../assets/exemples/detach-product-interviews-3.webp" alt="Sur cinq personnes, trois vont dans un sens, une dit le contraire et une n’en a pas parlé. Une citation exacte indique sa ligne." width="480">

- Tirer les constats utiles à la décision de vos transcriptions ou notes<br><em>« Voici six transcriptions : qu’ont-ils vraiment dit sur l’export ? »</em>
- Appuyer chaque constat sur des citations exactes et leur emplacement
- Distinguer ce que chacun a fait, pense, promet ou rapporte
- Compter les personnes pour, contre, partagées ou qui n’en parlent pas
- Garder les contradictions et les avis isolés
- Signaler les réponses obtenues par une question orientée<br><em>« Mes questions ont-elles influencé les réponses ? »</em>
- Dire ce que les entretiens ne prouvent pas
- Proposer la façon la moins coûteuse de vérifier ce qui reste incertain
- Retirer les noms et les coordonnées de la synthèse

#### Vérifier une synthèse existante

<img src="../../assets/exemples/detach-product-interviews-4.webp" alt="Dans une synthèse, une citation est introuvable dans les entretiens. L’autre est exacte, avec son emplacement." width="480">

- Comparer une synthèse aux transcriptions, sans la modifier<br><em>« Vérifie cette synthèse, des citations me semblent inventées. »</em>
- Repérer les citations inventées ou déformées
- Remplacer « beaucoup » ou « la plupart » par un nombre de personnes
- Retrouver les personnes que la synthèse a oubliées
- Proposer une formulation corrigée pour chaque erreur

### Ce qu’il contrôle

- Chaque citation, mot pour mot, avec son emplacement et la personne qui parle
- Les citations coupées, ou prises au milieu d’une phrase
- Le nombre de personnes annoncé pour chaque constat
- Les constats qui mélangent actes et promesses, ou reposent sur du ouï-dire
- Les noms à cacher, e-mails et numéros de téléphone oubliés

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

La liste qui relie chaque code à une personne est enregistrée dans un fichier séparé, à garder pour vous.

### À savoir avant de commencer

Il vous faut Node.js 20 et des transcriptions au format texte pour le contrôle automatique. Le reste fonctionne sans Node.js.

- Ce skill ne transcrit pas les enregistrements audio ou vidéo.
- Votre agent n’envoie aucune invitation sans votre accord sur le texte et les destinataires.
- Une citation sans nom peut malgré tout trahir son auteur : relisez la synthèse avant de la partager.
- Le contrôle ne dit pas si une citation justifie la conclusion qu’on en tire.
- Ce skill ne remplace pas un avis juridique : consultez les textes officiels avant de vous y fier.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent prepares your user interviews, then works out what people really said. Every finding comes with exact quotes and where to find them in the transcript.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-interviews-en.jpg"><img src="../../assets/exemples/detach-product-interviews-en.webp" alt="A question that hinted at its own answer is replaced. The customer’s reply is filed as a fact." width="600"></picture>

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-interviews
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-interviews` in Claude Code or `$detach-product-interviews` in Codex.

### Everything you can ask for

#### Prepare the interviews

<img src="../../assets/exemples/detach-product-interviews-1-en.webp" alt="A four-step interview guide. Two questions about the past are starred, and the team’s own idea comes last." width="480">

- Pin down the decision, and the answers that would change it
- Check first whether your data or support messages already hold the answer
- Suggest who to meet, and how many people per group<br><em>“Who should I talk to about cancellations?”</em>
- Say who that choice leaves out
- Write one or two questions to select participants
- Write an invitation of under 100 words<br><em>“Write the invitation for our former customers.”</em>
- Prepare a guide of two pages at most to keep in front of you<br><em>“Get me ready to interview customers who cancelled.”</em>
- Reword a question that hints at its own answer<br><em>“Is my question leading?”</em>
- Prepare the five lines to note down after each interview

#### Ask participants for consent

<img src="../../assets/exemples/detach-product-interviews-2-en.webp" alt="Two separate answers: the person agrees to take part but not to be recorded, so notes are taken instead." width="480">

- Write the words to read aloud to ask for consent and permission to record<br><em>“What do I say before I record a call?”</em>
- Ask separately about taking part and being recorded
- List what participants need to know before the interview
- Link to official rules on recording and personal data in Europe and the US<br><em>“Can I record someone who lives in France?”</em>
- Say when to get advice before inviting: children, patients, employees

#### Work out what people said

<img src="../../assets/exemples/detach-product-interviews-3-en.webp" alt="Of five people, three point one way, one says the opposite and one never raised it. An exact quote gives its line." width="480">

- Turn transcripts or notes into the findings that matter for your decision<br><em>“Here are six transcripts. What did people actually say about the export?”</em>
- Back every finding with exact quotes and where to find them
- Separate what each person did, thinks, promises or says about others
- Count who is for, against, both ways or never raised it
- Keep the contradictions and the lone voices
- Flag answers that came from a leading question<br><em>“Did my questions influence the answers?”</em>
- Say what the interviews can’t prove
- Suggest the cheapest way to check what is still uncertain
- Take names and contact details out of the findings

#### Check an existing summary

<img src="../../assets/exemples/detach-product-interviews-4-en.webp" alt="In a summary, one quote appears in none of the interviews. The other is exact, with its place." width="480">

- Compare a summary with the transcripts, without changing it<br><em>“Check this summary. I think some quotes are made up.”</em>
- Find quotes that were made up or altered
- Replace “many” or “most” with a number of people
- Find the people the summary left out
- Suggest corrected wording for each mistake

### What it checks

- Every quote, word for word, with its place and who was speaking
- Quotes that were cut, or taken from the middle of a sentence
- The number of people given for each finding
- Findings that mix acts and promises, or rest on hearsay
- Names to hide, email addresses and phone numbers left in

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
4. says what the interviews can’t prove, and what to decide or check next.

The list of who is who goes in a separate file for you to keep private.

### Before you start

You’ll need Node.js 20 and transcripts saved as text for the automatic check. Everything else works without Node.js.

- This skill doesn’t transcribe audio or video recordings.
- Your agent sends no invitation until you approve the text and the recipients.
- A quote can still give someone away, even without a name, so read the findings before you share them.
- The check can’t tell whether a quote supports the conclusion drawn from it.
- This skill doesn’t replace legal advice: read the official texts before you rely on them.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
