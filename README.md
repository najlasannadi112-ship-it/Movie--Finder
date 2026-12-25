# Movie Finder

Application web Front-End réalisée avec React et Vite. Elle permet de découvrir des programmes, rechercher par titre, consulter les détails et enregistrer des favoris.

## API utilisée
[TVmaze API](https://www.tvmaze.com/api) — API publique gratuite, sans clé API.
Les données concernent principalement des séries et programmes TV. L'application utilise Axios pour communiquer avec l'API.

## Technologies
- React JS
- React Router DOM
- Axios
- Hooks React : useState et useEffect
- LocalStorage
- HTML et CSS responsive
- Vite

## Installation
1. Installer Node.js.
2. Ouvrir le dossier du projet dans VS Code.
3. Dans le terminal :

```bash
npm install
npm run dev
```

4. Ouvrir l'adresse locale affichée par Vite (généralement http://localhost:5173).

## Fonctionnalités
- Afficher les programmes populaires depuis l'API.
- Rechercher un programme par son titre.
- Voir les informations détaillées d'un programme.
- Ajouter et retirer des favoris.
- Conserver les favoris dans LocalStorage.
- Formulaire de contact avec validation HTML et gestion d'événement.
- Navigation entre les pages avec React Router.

## Remarque
La page Contact est une démonstration côté interface : le formulaire affiche une confirmation, mais n'envoie pas de véritable e-mail.
