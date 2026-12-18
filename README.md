# Guide Star Wars

Application web qui recense toutes les séries et tous les films Star Wars, rangés dans l'ordre de l'histoire. On y trouve les notes critiques de chaque titre, et on peut suivre ce qu'on a déjà regardé.

**Démo en ligne : https://simonroux-pro.github.io/star-wars-guide/**

![Aperçu de la page d'accueil](docs/apercu.png)

## Fonctionnalités

- **Frise chronologique** : 33 titres (20 séries, 13 films) répartis dans 7 ères, de la Haute République au Premier Ordre.
- **Catalogue filtrable** : par format (séries ou films), par type (live ou animation) et par statut de visionnage, avec une recherche en texte libre sur les titres français et anglais.
- **Tri** par ordre chronologique, par note critique ou par date de sortie.
- **Fiche détaillée** pour chaque titre : résumé, format, place dans l'histoire, note Rotten Tomatoes par saison et note IMDb quand elle est connue.
- **Suivi de visionnage** (à voir, en cours, vu), avec une barre de progression. Le suivi est enregistré dans le navigateur.
- **Suggestion** « Que regarder ce soir ? » : propose d'abord un titre en cours, sinon un des mieux notés parmi ceux pas encore vus.
- **Affiches générées** en SVG pour chaque titre : déterministes, sans aucune image externe.
- Responsive (mobile, tablette, desktop) et accessible au clavier.

![Fiche détaillée d'une série](docs/fiche.png)

## Stack technique

- HTML, CSS et JavaScript natifs (modules ES), **sans framework ni dépendance**.
- Persistance avec `localStorage`, protégée pour que la page fonctionne même sans stockage.
- Tests unitaires avec le test runner intégré à Node.js (`node:test`).

## Architecture

```
index.html          structure de la page
css/style.css       styles (thème sombre, grilles responsives)
js/data.js          données : ères et catalogue des titres
js/catalog.js       logique métier pure : filtres, tri, moyennes, suggestion
js/store.js         persistance du suivi et des filtres
js/poster.js        génération des affiches SVG (PRNG à graine)
js/app.js           rendu et gestion des événements
tests/              tests unitaires de la logique et de l'intégrité des données
```

La logique métier (`catalog.js`) ne touche pas au DOM, ce qui permet de la tester directement avec Node.

## Lancer le projet

```bash
npm start   # serveur local sur http://localhost:3000
npm test    # tests unitaires (Node 20 ou plus)
```

Les modules ES ne se chargent pas en ouvrant `index.html` directement depuis le disque : il faut passer par un serveur local.

## Sources des notes

- Rotten Tomatoes, classements des séries et des films Star Wars (mis à jour le 19 mai 2026).
- Notes IMDb relevées dans la presse spécialisée.

Les dates dans l'univers sont approximatives (av. BY / ap. BY = avant / après la bataille de Yavin).

## Avertissement

Projet personnel non officiel, sans lien avec Lucasfilm ni Disney. Star Wars est une marque de Lucasfilm Ltd. Aucune image officielle n'est utilisée : toutes les illustrations sont générées par le code.

## Auteur

Simon Roux, pro.simon.roux@gmail.com
