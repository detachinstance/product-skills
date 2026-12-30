<img src="../../assets/detach-product-context.svg" alt="" width="180">

# Detach-product-context

[Français](#français) · [English](#english)

## Français

Votre agent rassemble sur une page l’essentiel de votre produit : à qui il s’adresse, votre vocabulaire, vos objectifs, vos limites. Chacun la lit avant de travailler, et vous n’avez plus à tout réexpliquer.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-context.jpg"><img src="../../assets/exemples/detach-product-context.webp" alt="Des notes éparses et une fiche produit" width="600"></picture>

Les informations éparses trouvent leur place. Le budget manque, et la page le dit.

### Exemples de demandes

- « Crée un product.md à partir de ce qu’il y a dans le projet. »
- « Notre product.md est-il encore à jour ? »
- « Nous abandonnons les rappels par SMS : ajoute cette décision à la page du produit. »
- « Fais en sorte que Claude Code et Codex lisent cette page. »

### Installation

Dans le dossier de votre projet, lancez cette commande :

```sh
npx skills add detachinstance/product-skills --skill detach-product-context
```

Formulez ensuite vos demandes comme d’habitude : votre agent fait appel au skill quand le besoin se fait sentir. Pour le lancer vous-même, tapez `/detach-product-context` dans Claude Code ou `$detach-product-context` dans Codex.

### Déroulement

Votre agent :

1. parcourt les documents du projet, les textes de l’interface et votre site ;
2. relève les contradictions, par exemple deux chiffres différents pour la même chose, et vous demande de trancher ;
3. rédige `product.md`, une page où chaque fait est suivi de sa source ;
4. vous signale ce qui est confidentiel si d’autres personnes ont accès au projet ;
5. vous montre le texte et attend votre accord avant de l’enregistrer.

Si vous lui demandez d’avancer sans vous, il crée la page et indique les points à vérifier. Il ne modifie jamais une page existante sans votre accord.

Pour une page déjà en place, il recherche les faits qui ont vieilli, les liens rompus et les contradictions, puis vous propose les lignes à modifier. Quand vous prenez une décision durable, il met à jour la ligne concernée, avec la date et la raison.

Claude Code et Codex n’ouvrent pas `product.md` d’eux-mêmes. Il faut une ligne dans `CLAUDE.md` ou `AGENTS.md` : votre agent vous la propose et vous dit où la placer.

Un script repère les sources trop anciennes, les liens rompus et ce qui ressemble à un mot de passe ou à des coordonnées personnelles. Il nécessite Node.js 20. Il ne vérifie pas si les faits sont exacts et ne reconnaît pas les noms de personnes.

### Licence

Ce skill est gratuit, y compris pour un usage commercial. Pour le revendre ou en publier une version modifiée, contactez-nous au préalable. Les conditions complètes figurent dans la [licence](LICENSE).

## English

Your agent puts the key facts about your product on one page: who uses it, the words you use, your goals and your limits. People and agents read it before they start, so you don't have to explain everything again.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="../../assets/exemples/detach-product-context.jpg"><img src="../../assets/exemples/detach-product-context.webp" alt="Scattered notes and a product sheet" width="600"></picture>

Scattered facts find their place. The budget is missing, and the page says so. The text in the picture is in French.

### Things to ask

- "I'm tired of explaining our product. Write a product.md from what's in this project."
- "Is our product.md still right?"
- "We've dropped text reminders. Add that to the product page."
- "Get Claude Code and Codex to read it."

### Install

Run this command in your project folder:

```sh
npx skills add detachinstance/product-skills --skill detach-product-context
```

Then talk to your agent as usual. It picks up the skill when your request calls for it. To start it yourself, type `/detach-product-context` in Claude Code or `$detach-product-context` in Codex.

### How it works

Your agent:

1. reads the project's documents, the text in the interface and your website;
2. looks for contradictions, such as two figures for the same thing, and asks you which is right;
3. writes `product.md`, a single page that gives the source of every fact;
4. points out anything confidential if people outside your team can see the project;
5. shows you the page and waits for your go-ahead before saving it.

If you ask it to go ahead without you, it creates the page and marks what still needs checking. It never changes an existing page without your approval.

Once you have a page, the agent can review it. It looks for outdated facts, broken links and contradictions, then shows you the exact lines to change. When you make a lasting decision, it updates the line concerned, with the date and the reason.

Claude Code and Codex don't open `product.md` on their own. They need a line in `CLAUDE.md` or `AGENTS.md`. Your agent suggests the line and tells you where it goes.

A script finds old sources, broken links, and anything that looks like a password or personal contact details. It needs Node.js 20. It can't tell whether your facts are right, and it doesn't recognise people's names.

### Licence

This skill is free to use, including in commercial projects. Contact us before you resell it or publish a modified version. The full terms are in the [licence](LICENSE).
