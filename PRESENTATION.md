# Présentation du projet — Movie Finder

## 1. Présentation
Movie Finder est une application web Front-End qui permet aux utilisateurs de découvrir des programmes, de rechercher un titre, de consulter ses informations et de garder leurs favoris.

## 2. Objectif
L'objectif est de pratiquer les notions du module React JS dans une application concrète : composants, props, state, hooks, événements, formulaires, routage et consommation d'une API publique.

## 3. Technologies utilisées
- React JS : création de l'interface.
- React Router DOM : navigation entre les pages.
- Axios : appels HTTP vers l'API.
- TVmaze API : source publique des données.
- CSS : mise en forme responsive.
- LocalStorage : sauvegarde locale des favoris.

## 4. Fonctionnalités
1. Accueil : affiche une sélection de programmes populaires.
2. Explorer : recherche des programmes par titre.
3. Détails : affiche le résumé, les genres, la note, la langue et la date de sortie.
4. Favoris : ajoute ou retire un programme de la liste.
5. Contact : formulaire avec champs obligatoires et message de confirmation.

## 5. Notions React utilisées
- Composants : Navbar, MovieCard et Loader sont réutilisés dans plusieurs pages.
- Props : les données et fonctions sont transmises aux composants enfants.
- useState : gère la recherche, les résultats, le chargement, les favoris et les champs du formulaire.
- useEffect : charge les données de l'API et sauvegarde les favoris.
- Événements : onChange, onClick et onSubmit.
- Rendu conditionnel : affichage du chargement, des erreurs ou du message lorsqu'aucun résultat n'existe.
- Listes : map() affiche les cartes des programmes.
- React Router : routes Accueil, Explorer, Détails, Favoris et Contact.
- Axios : GET pour récupérer les données de l'API.

## 6. API
L'application utilise TVmaze API, une API publique qui ne nécessite pas de clé.
- GET /shows?page=0 : récupérer les programmes.
- GET /search/shows?q=... : rechercher par titre.
- GET /shows/{id}?embed=cast : récupérer les détails.

## 7. Conclusion
Ce projet m'a permis de mettre en pratique les notions essentielles de React et de comprendre comment connecter une application Front-End à une API publique.
