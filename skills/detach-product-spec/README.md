<img src="../../assets/detach-product-spec.svg" alt="" width="180">

# Detach-product-spec

[Français](#français) · [English](#english)

## Français

Votre agent part d’un problème et rédige la spécification dont l’équipe a besoin pour décider ou développer. Il distingue ce que vous savez, ce que vous supposez et ce qu’il reste à vérifier.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-spec.jpg"><img src="../../assets/exemples/detach-product-spec.webp" alt="Une demande et l’exemple rédigé qui la précise" width="600"></picture>

« Il faut un bouton Export » devient un exemple que l’équipe peut tester.

### Exemples de demandes

- « Rédige la spec de l’annulation en ligne, les développeurs commencent lundi. »
- « Ce problème mérite-t-il qu’on s’y intéresse ? Fais-moi une page pour en décider. »
- « Découpe cette fonctionnalité en user stories avec des exemples testables. »
- « Relis cette spec du point de vue du support et des développeurs. »

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-spec
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-spec` dans Claude Code ou `$detach-product-spec` dans Codex.

### Déroulement

Votre agent :

1. revient au problème et vous pose trois questions au maximum ;
2. choisit le format adapté : une page pour décider, une spécification pour développer ou une vérification avant le lancement ;
3. indique la source de chaque affirmation importante, ou la façon de la vérifier ;
4. prévoit les cas difficiles : erreur, connexion perdue, droits d’accès, annulation ;
5. relit le document du point de vue de ceux qui développeront la fonctionnalité, l’utiliseront ou répondront aux questions des clients.

Quand un chiffre manque, il l’écrit. Les questions sans réponse figurent à la fin, avec le nom ou le rôle de la personne qui peut y répondre.

Il peut aussi créer les user stories dans GitHub, une fois que vous avez validé la liste exacte. Il lui faut pour cela [GitHub CLI](https://cli.github.com).

Pour ne pas répéter le contexte à chaque demande, conservez-le dans un fichier `product.md` : vos utilisateurs, votre vocabulaire, vos objectifs. Ce fichier est facultatif : [Detach-product-context](../detach-product-context/README.md#français) peut le rédiger avec vous.

Un script repère les oublis de forme, comme une question sans responsable ou un mot trop vague. Il nécessite Node.js 20. Il ne vérifie pas si vos informations sont exactes.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent starts from a problem and writes the spec your team needs to decide or build. It keeps what you know apart from what you assume and what still needs checking.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-spec.jpg"><img src="../../assets/exemples/detach-product-spec.webp" alt="A request and the written example that makes it precise" width="600"></picture>

“We need an Export button” becomes an example the team can test. The text in the picture is in French.

### Things to ask

- "Write the spec for shift swaps. The engineers start on Monday."
- "Is this problem worth looking into? Give me one page to decide."
- "Split this feature into user stories with testable examples."
- "Are we ready to launch? Check against the spec."

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-spec
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-spec` in Claude Code or `$detach-product-spec` in Codex.

### How it works

Your agent:

1. goes back to the problem and asks three questions at most;
2. picks the right format: one page to decide, a full spec to build from, or a check before launch;
3. gives the source of each important claim, or a way to test it;
4. covers the difficult cases, such as errors, lost connections, permissions and undo;
5. rereads the document as the people who will build it, use it, support it or approve it.

If a number is missing, the document says so. Unanswered questions are listed at the end, each with the person or role who can answer.

It can also create the user stories as GitHub issues once you've approved the exact list. That needs the [GitHub CLI](https://cli.github.com).

To avoid repeating yourself, you can keep your users, vocabulary and goals in a `product.md` file, which the agent reads each time. It's optional, and [Detach-product-context](../detach-product-context/README.md#english) can write it with you.

A script finds gaps in the form, such as a question with no owner or a vague word. It needs Node.js 20, and it can't tell whether your facts are right.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
