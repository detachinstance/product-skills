<img src="../../assets/detach-product-spec.svg" alt="" width="180">

# Detach-product-spec

[Français](#français) · [English](#english)

## Français

Votre agent part d’un problème et rédige la spécification dont l’équipe a besoin pour décider ou développer. Il distingue ce que vous savez, ce que vous supposez et ce qu’il reste à vérifier.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-spec.jpg"><img src="../../assets/exemples/detach-product-spec.webp" alt="« Il faut un bouton Export » devient un exemple que l’équipe peut tester." width="600"></picture>

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-spec
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-spec` dans Claude Code ou `$detach-product-spec` dans Codex.

### Tout ce que vous pouvez demander

#### Décider si un problème mérite qu’on s’y intéresse

<img src="../../assets/exemples/detach-product-spec-1.webp" alt="La demande est une appli. Le vrai problème : tout ferme à 18 h. Une réponse plus petite suffit, un casier dehors." width="480">

- Rédiger une page pour étudier un problème, l’écarter ou le résoudre<br><em>« Ce problème mérite-t-il qu’on s’y intéresse ? »</em>
- Retrouver le problème derrière une solution demandée<br><em>« On me demande un bouton Export : pour quoi faire ? »</em>
- Signaler une réponse plus petite qui suffirait
- Distinguer ce qui est connu, supposé ou manquant
- Écrire d’avance le résultat qui ferait abandonner le sujet

#### Rédiger la spécification

<img src="../../assets/exemples/detach-product-spec-2.webp" alt="Le parcours choisir, payer, confirmé, et trois cas difficiles au paiement : carte refusée, réseau coupé, double clic." width="480">

- Rédiger une spécification complète, d’environ 1 500 mots par fonctionnalité<br><em>« Rédige la spec de l’annulation en ligne. »</em>
- Délimiter ce qui est inclus et exclu, avec les raisons
- Décrire le parcours étape par étape et les règles à respecter
- Prévoir les cas difficiles : erreur, connexion perdue, droits d’accès, annulation<br><em>« Quels cas avons-nous oubliés ? »</em>
- Définir comment mesurer le résultat, à partir de la valeur actuelle
- Fixer ce qui ne doit pas se dégrader, et à quel seuil s’arrêter
- Préciser les besoins d’accessibilité, selon les WCAG 2.2
- Lister les données personnelles : utilité, accès, durée de conservation
- Prévoir une ouverture progressive et un retour en arrière
- Lister les questions ouvertes, avec la personne qui peut y répondre
- Dire ce qui peut commencer et ce qui attend une réponse<br><em>« Les développeurs commencent lundi : par quoi ? »</em>
- Reprendre le modèle de document de votre équipe

#### Découper en user stories

<img src="../../assets/exemples/detach-product-spec-3.webp" alt="« Annuler une séance » est découpé en trois parties. Annuler la veille passe en premier." width="480">

- Découper une fonctionnalité en parties utiles à quelqu’un<br><em>« Découpe cette fonctionnalité en user stories avec des exemples testables. »</em>
- Donner pour chaque story un exemple concret à tester
- Commencer par la version la plus courte qui va jusqu’au bout
- Indiquer les stories qui attendent une réponse
- Créer les stories dans GitHub après validation de la liste exacte<br><em>« Crée ces stories dans GitHub. »</em>
- Rechercher les doublons dans GitHub avant toute création

#### Relire une spec ou vérifier un lancement

<img src="../../assets/exemples/detach-product-spec-4.webp" alt="Avant un lancement, deux points ont été essayés et le retour arrière n’est pas vérifié. Conclusion : attendre." width="480">

- Relire une spec selon six points de vue, sans la modifier<br><em>« Cette spec est-elle prête ? »</em>
- Relire du point de vue de votre choix, comme le support<br><em>« Relis cette spec du point de vue du support, puis des développeurs. »</em>
- Classer les défauts par gravité, avec une correction proposée
- Comparer chaque promesse de la spec à ce qui est réellement prêt<br><em>« Sommes-nous prêts à lancer ? Compare avec la spec. »</em>
- Recommander d’ouvrir, d’ouvrir à quelques personnes ou d’attendre

### Ce qu’il contrôle

- Sections manquantes ou vides, selon le type de document
- Affirmations sans source dans les parties qui décrivent le problème
- Mesures sans valeur actuelle ou sans source
- Stories sans exemple complet et questions sans responsable
- Mots vagues, comme « rapide » ou « intuitif », et passages à compléter

### Déroulement

Votre agent :

1. revient au problème et vous pose trois questions au maximum ;
2. choisit le format adapté : une page pour décider, une spécification pour développer ou une vérification avant le lancement ;
3. indique la source de chaque affirmation importante, ou la façon de la vérifier ;
4. prévoit les cas difficiles : erreur, connexion perdue, droits d’accès, annulation ;
5. relit le document selon six points de vue : développement, utilisation, décision, mesure, support et protection des données.

Pour ne pas répéter le contexte à chaque demande, conservez-le dans un fichier `product.md` : vos utilisateurs, votre vocabulaire, vos objectifs. Ce fichier est facultatif : [Detach-product-context](../detach-product-context/README.md#français) peut le rédiger avec vous.

### À savoir avant de commencer

Il vous faut Node.js 20 pour le contrôle automatique et [GitHub CLI](https://cli.github.com) pour créer les stories dans GitHub. Le reste fonctionne sans.

- Ce skill n’écrit pas le code et ne dessine pas les écrans.
- Votre agent n’invente ni chiffre, ni date, ni estimation : s’il en manque, le document le dit.
- Le contrôle ne dit pas si vos informations sont exactes.
- Votre agent signale les questions sur les données personnelles, sans donner de réponse juridique.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent starts from a problem and writes the spec your team needs to decide or build. It keeps what you know apart from what you assume and what still needs checking.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-spec-en.jpg"><img src="../../assets/exemples/detach-product-spec-en.webp" alt="“We need an Export button” becomes an example the team can test." width="600"></picture>

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-spec
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-spec` in Claude Code or `$detach-product-spec` in Codex.

### Everything you can ask for

#### Decide whether a problem deserves attention

<img src="../../assets/exemples/detach-product-spec-1-en.webp" alt="The request is an app. The real problem: closing time is 6pm. Something smaller is enough, a locker outside." width="480">

- Write one page on whether to study, drop or solve a problem<br><em>“Is this problem worth looking into?”</em>
- Find the problem behind a requested solution<br><em>“They want an Export button. What’s the real need?”</em>
- Point out a smaller answer that would be enough
- Separate what is known, assumed or missing
- State in advance the result that would make you drop it

#### Write the spec

<img src="../../assets/exemples/detach-product-spec-2-en.webp" alt="The steps choose, pay, booked, and three difficult cases at payment: card declined, connection lost, double click." width="480">

- Write a full spec, about 1,500 words for one feature<br><em>“Write the spec for shift swaps.”</em>
- Set what’s in and what’s out, with the reasons
- Describe the journey step by step, and the rules that apply
- Plan for difficult cases: errors, lost connection, permissions, undo<br><em>“Which cases have we missed?”</em>
- Define how to measure the result, starting from today’s figure
- Set what must not get worse, and the point at which to stop
- Spell out accessibility needs, based on WCAG 2.2
- List personal data: why it’s needed, who sees it, how long it’s kept
- Plan a gradual launch and a way back
- List open questions, with who can answer each one
- Say what can start and what is waiting for an answer<br><em>“The engineers start on Monday. With what?”</em>
- Use your team’s own template

#### Split the work into user stories

<img src="../../assets/exemples/detach-product-spec-3-en.webp" alt="“Cancel a session” is split into three parts. Cancelling the day before comes first." width="480">

- Split a feature into parts that are each useful to someone<br><em>“Split this feature into user stories with testable examples.”</em>
- Give every story a concrete example to test
- Start with the thinnest version that works from end to end
- Flag stories that are waiting for an answer
- Create the stories in GitHub once you approve the exact list<br><em>“Create these stories in GitHub.”</em>
- Look for duplicates in GitHub before creating anything

#### Review a spec or check a launch

<img src="../../assets/exemples/detach-product-spec-4-en.webp" alt="Before a launch, two items have been tested and the undo plan hasn’t been verified. Verdict: wait." width="480">

- Review a spec from six points of view, without changing it<br><em>“Is this spec ready?”</em>
- Review from the point of view you choose, such as support<br><em>“Review this spec as support would, then as the engineers would.”</em>
- Rank problems by severity, with a suggested fix
- Compare each promise in the spec with what’s actually ready<br><em>“Are we ready to launch? Check against the spec.”</em>
- Recommend opening, opening to a few people, or waiting

### What it checks

- Missing or empty sections, depending on the type of document
- Claims without a source in the parts that describe the problem
- Measures with no current figure or no source
- Stories without a full example, and questions with no owner
- Vague words such as “fast” or “intuitive”, and gaps left to fill

### How it works

Your agent:

1. goes back to the problem and asks three questions at most;
2. picks the right format: one page to decide, a full spec to build from, or a check before launch;
3. gives the source of each important claim, or a way to test it;
4. covers the difficult cases, such as errors, lost connections, permissions and undo;
5. rereads the document from six points of view: building, using, deciding, measuring, supporting and protecting data.

To avoid repeating yourself, you can keep your users, vocabulary and goals in a `product.md` file, which the agent reads each time. It’s optional, and [Detach-product-context](../detach-product-context/README.md#english) can write it with you.

### Before you start

You’ll need Node.js 20 for the automatic check, and the [GitHub CLI](https://cli.github.com) to create stories in GitHub. Everything else works without them.

- This skill doesn’t write the code or design the screens.
- Your agent makes up no figures, dates or estimates: if one is missing, the document says so.
- The check can’t tell whether your facts are right.
- Your agent raises questions about personal data but gives no legal answers.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
