# SVG Diagram pour votre agent IA

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · **Français** · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

Décrivez le diagramme souhaité à votre agent. Il choisit l’un des [1 073 modèles](https://svgdiagram.ai/fr/templates), y insère votre contenu et enregistre le résultat au format SVG. Si le service enregistre une copie modifiable, toute personne disposant du lien peut la modifier dans le navigateur pendant 30 jours. L’utilisation est gratuite, y compris à des fins commerciales. Aucun compte ni aucune clé d’API ne sont nécessaires.

[![Analyse SWOT de Brightside, une start-up de kits repas](https://svgdiagram.ai/examples/fr/swot-quadrant-letter-badges-bullets.webp)](https://svgdiagram.ai/fr/edit/swot-quadrant-letter-badges-bullets)

## Installation

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

L’[outil en ligne de commande skills](https://skills.sh) prend notamment en charge Claude Code, Cursor, Codex, Windsurf et Antigravity. Il vous faut Node.js 18.3 ou une version ultérieure et une connexion Internet.

## Exemples de demandes

- Dessine le parcours d’une commande sur la boutique en ligne. Indique les étapes à suivre en cas de rupture de stock ou d’échec du paiement.
- Représente l’architecture de ce dépôt et enregistre le schéma à côté du README.
- Transforme ces notes de version en frise chronologique.
- Crée un organigramme à partir de `team.md`.
- Compare nos trois offres tarifaires dans un tableau.

Votre agent peut chercher des logigrammes, des feuilles de route, des graphiques, des entonnoirs, des cycles ou des cartes mentales. Il consulte les champs du modèle et choisit les couleurs, la police et les autres options. Chaque modèle fixe ses propres limites de longueur de texte et de nombre d’éléments.

## Exemple complet

Depuis la racine du dépôt que vous venez de cloner, exécutez ces commandes pour créer `design.json`, `content.json` et `swot.svg`. Pour obtenir votre propre analyse, modifiez les textes de `content.json` et relancez la dernière commande.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language fr
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language fr > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language fr --parameters content.json --out swot.svg
```

Gardez la même valeur de `--language` pour la recherche, la consultation du modèle et le rendu. Les valeurs possibles sont `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` et `pl`. La langue détermine les exemples, les libellés fixes et la typographie. Votre texte est conservé tel quel. Pour les caractères han communs à plusieurs langues, choisissez `zh-Hans` pour le chinois simplifié, `zh-Hant` pour le chinois traditionnel, `ja` pour le japonais ou `ko` pour le coréen. Sans indication de langue, le moteur reconnaît le japonais aux kana, le coréen au hangeul et le chinois traditionnel au bopomofo. Si le texte ne contient que des caractères han, il utilise les formes du chinois simplifié.

Dans `design.json`, le champ `example` contient des données d’exemple modifiables dans la langue demandée. Le champ `guidance` fournit à l’agent des consignes de rédaction en anglais. Modifiez les données copiées dans `content.json` en respectant les noms de champs et les valeurs autorisées par `parameterSchema`.

## Traitement des données

Votre agent prépare les données. Le [script Node.js fourni](../skills/svgdiagram) envoie le contenu du diagramme par HTTPS au serveur MCP hébergé sur `api.svgdiagram.ai`. Ce script fonctionne sans dépendances tierces et enregistre le SVG localement, même si le serveur ne renvoie pas le lien de modification facultatif (`editUrl`). Vous pouvez changer de service avec `SVGDIAGRAM_MCP_URL`. Pour effectuer le rendu sans transmettre de données à svgdiagram.ai, utilisez [la CLI, la compétence pour agents ou le serveur MCP via stdio du projet local](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/fr.md).

## Serveur MCP hébergé

Vous pouvez aussi connecter votre agent directement à la même bibliothèque de modèles sans créer de compte.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

Le code est distribué sous [licence MIT](../LICENSE).
