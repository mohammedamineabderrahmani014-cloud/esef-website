# Guide du projet ESEF — niveau S1

## 1. Résumé du projet

Ce projet est une maquette de portail étudiant pour une École Supérieure de l'Éducation et de la Formation (ESEF). Il présente l'établissement, des exemples de formations, des actualités de démonstration, une galerie, des services, un formulaire de pré-inscription simulé et un formulaire de contact simulé.

Les formations, les coordonnées et les annonces sont des exemples : elles ne doivent pas être présentées comme des informations officielles sans vérification auprès de l'ESEF concernée. Le site n'a pas de serveur et ne transmet aucune candidature.

## 2. Organisation des fichiers

```text
esef-website/
├── index.html
├── GUIDE.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── learning.svg
    ├── news-campus.svg
    ├── news-event.svg
    └── news-library.svg
```

- `index.html` contient les textes, les sections, les liens, les formulaires et les images.
- `css/style.css` définit les couleurs, la mise en page, les états au survol, le thème sombre et l'adaptation aux petits écrans.
- `js/script.js` ajoute les comportements : menu, thème, filtres, validations, boutons et animations au défilement.
- `images/` contient des illustrations SVG originales conçues pour la maquette. Ce ne sont pas des photos officielles du campus.

Pour ouvrir la maquette, ouvre le dossier dans VS Code, puis `index.html` avec Live Server. Le projet peut aussi être ouvert directement dans un navigateur. Aucun framework ni installation n'est nécessaire.

## 3. Construction étape par étape

1. Construire une structure HTML lisible avec un en-tête, une navigation, un contenu principal et un pied de page.
2. Ajouter les sections demandées : accueil, présentation, formations, actualités, galerie, services, inscription et contact.
3. Créer un fichier CSS séparé pour le thème bleu universitaire, les cartes, les formulaires et les vues téléphone/tablette.
4. Ajouter JavaScript sans bibliothèque pour rendre le menu, les filtres et les formulaires interactifs.
5. Vérifier les éléments dans un navigateur : les images s'affichent, les catégories filtrent les annonces, le formulaire réagit aux erreurs et le menu mobile s'ouvre.

## 4. Balises HTML réellement utilisées

Les balises sont choisies en fonction de leur sens. Le projet n'utilise pas artificiellement toutes les balises possibles.

| Balise | Utilité | Exemple réel du projet |
|---|---|---|
| `<!DOCTYPE html>` | Demande au navigateur de lire le document en HTML moderne. | Première ligne de `index.html`. |
| `<html lang="fr">` | Élément racine et langue principale du document. | Le document indique le français pour l'accessibilité et les outils de lecture. |
| `<head>` | Contient les réglages et informations non visibles comme le titre. | Le titre, les meta, la feuille CSS et le script sont dans `<head>`. |
| `<meta>` | Définit l'encodage, l'affichage mobile et la description. | `<meta name="viewport" content="width=device-width, initial-scale=1.0">`. |
| `<title>` | Définit le titre de l'onglet du navigateur. | `<title>ESEF — Portail étudiant</title>`. |
| `<link>` | Relie un fichier extérieur au document HTML. | `<link rel="stylesheet" href="css/style.css">`. |
| `<script defer>` | Charge le JavaScript sans bloquer la lecture du HTML. | `<script src="js/script.js" defer></script>`. |
| `<body>` | Contient tout ce qui s'affiche sur la page. | Tout le site se trouve entre `<body>` et `</body>`. |
| `<header>` | En-tête du site. | `.site-header` contient le logo et les liens principaux. |
| `<nav>` | Groupe les liens de navigation. | `#primaryNav` contient les liens vers les sections. |
| `<main>` | Contenu principal unique de la page. | `#main` regroupe toutes les grandes sections. |
| `<section>` | Regroupe un thème cohérent de la page. | `id="formations"` forme une section consacrée aux parcours. |
| `<article>` | Élément autonome, comme une carte d'actualité ou de formation. | `.news-card` est une annonce que l'on peut lire séparément. |
| `<aside>` | Contenu complémentaire à l'information principale. | La note de confidentialité du formulaire est un complément. |
| `<footer>` | Pied de page et informations de fin. | `.site-footer` contient le rappel pédagogique. |
| `<h1>`, `<h2>`, `<h3>` | Titres hiérarchisés : titre principal, sections, cartes. | Le titre de la bannière est `<h1>`; les titres des sections sont `<h2>`. |
| `<p>` | Texte en paragraphe. | La description d'une formation est un `<p>`. |
| `<em>` | Met une expression en emphase et permet son style. | `<em>former demain.</em>` dans la bannière. |
| `<strong>` | Indique une information importante. | Le nom `ESEF` dans le logo utilise `<strong>`. |
| `<small>` | Texte secondaire ou indication discrète. | Le nom complet de l'établissement dans le logo. |
| `<a>` | Lien vers une section ou une adresse e-mail. | `<a href="#inscription">Inscription</a>`. |
| `<img>` | Affiche une image. `alt` décrit l'image si elle n'est pas vue. | `<img src="images/learning.svg" alt="Illustration d'étudiants...">`. |
| `<figure>` et `<figcaption>` | Image et légende associée. | Chaque illustration de galerie possède sa légende. |
| `<div>` et `<span>` | Conteneurs neutres utiles pour la mise en page ou un petit élément. | `.hero-grid` organise la bannière; `.brand-mark` contient la lettre E. |
| `<button>` | Déclenche une action JavaScript, sans changer de page. | Le bouton du thème et les filtres d'actualités. |
| `<form>` | Regroupe les champs qui forment un formulaire. | `#registrationForm` regroupe les informations étudiantes. |
| `<label>` | Associe un texte à un champ, notamment avec `for` et `id`. | `<label for="studentEmail">Adresse e-mail</label>`. |
| `<input>` | Champ de saisie : texte, date, e-mail, téléphone, mot de passe ou case. | `type="date"` demande la date de naissance. |
| `<select>` et `<option>` | Proposent une liste de choix. | Les listes « Filière souhaitée » et « Niveau d'études ». |
| `<textarea>` | Zone de texte sur plusieurs lignes. | Le champ du message dans le formulaire de contact. |
| `<ul>` et `<li>` | Liste non ordonnée. | La liste des étapes dans la carte de bienvenue. |
| `<address>` | Coordonnées associées au contact. | Le bloc de contact donne l'e-mail d'exemple et l'adresse à compléter. |
| `<br>` | Retour à la ligne dans un texte court ou un titre. | Le titre d'accueil sépare ses deux lignes avec `<br>`. |

`table`, `audio`, `video`, `iframe`, `pre`, `code`, `sub` ou `sup` ne sont pas nécessaires au contenu de cette maquette. On ne les ajoute pas simplement pour pouvoir dire qu'elles sont présentes. Le formulaire utilise les vrais éléments adaptés aux saisies et aux choix.

## 5. CSS : notions importantes

- **Variables CSS** : `:root` définit les couleurs une fois, par exemple `--navy` et `--blue`. On les réutilise avec `var(--navy)`.
- **Sélecteurs** : `.news-card` cible une classe; `#registrationForm` désigne un identifiant unique; `body.dark-theme` applique des styles lorsque la classe du thème sombre est active.
- **Modèle de boîte** : `box-sizing: border-box` rend les dimensions plus faciles à calculer, car la bordure et le remplissage sont compris dans la largeur.
- **Flexbox** : `display: flex` aligne des éléments dans une ligne ou une colonne, par exemple dans l'en-tête.
- **Grid** : `display: grid` organise les cartes et les formulaires en colonnes. Les règles changent dans `@media` pour les petits écrans.
- **Espacements** : `margin` sépare l'élément des autres; `padding` crée de l'espace à l'intérieur.
- **Couleur et texte** : `color`, `background`, `font-size`, `font-weight` et `line-height` règlent le contraste et la lisibilité.
- **Bordures** : `border`, `border-radius` et `box-shadow` donnent une séparation douce aux cartes et champs.
- **Transitions** : `transition` rend le survol et le changement de thème moins brusques.
- **Animations** : `@keyframes` décrit une animation; `animation` l'applique à l'illustration. La règle `prefers-reduced-motion` respecte les personnes qui demandent moins d'animations.
- **Responsive** : `@media (max-width: 760px)` change le menu et les colonnes sur téléphone.

## 6. JavaScript : fonctions principales

- Le gestionnaire du menu ajoute ou retire la classe `open` et met à jour `aria-expanded`.
- `setTheme(isDark)` ajoute ou retire `dark-theme`. Le choix de thème est mémorisé dans `localStorage` quand le navigateur le permet.
- Les boutons `data-filter` comparent leur catégorie à `data-category` sur les actualités et cachent les cartes qui ne correspondent pas.
- Les boutons `data-password` changent le champ associé de `type="password"` à `type="text"`.
- `showFieldError()` affiche une erreur sous le champ et définit `aria-invalid`.
- `validateRegistration()` vérifie le nom, la date non future, l'e-mail, le téléphone, les sélections, le format du mot de passe, sa confirmation et le consentement à la simulation.
- Le formulaire d'inscription affiche un résultat de simulation. Il ne fait aucun `fetch`, ne transmet aucune candidature et n'enregistre pas le mot de passe.
- Le formulaire de contact vérifie le format et la longueur, puis explique que le message n'a pas été envoyé.
- Le bouton `#backToTop` apparaît après défilement et remonte doucement en haut.
- `IntersectionObserver` ajoute `visible` aux éléments `.reveal` lorsqu'ils entrent à l'écran. Une solution de repli affiche le contenu si l'API n'existe pas.
- `new Date().getFullYear()` met l'année actuelle dans le pied de page.

### Exemple de validation

```js
if (confirmPassword !== password) {
  fail("confirmPassword", "Les deux mots de passe doivent être identiques.");
}
```

Le programme compare les deux chaînes de caractères. Si elles sont différentes, il affiche un message et empêche le succès du formulaire.

## 7. Comment les trois technologies travaillent ensemble

1. **HTML** crée le champ et le bouton, par exemple le champ `#password`.
2. **CSS** donne une apparence au champ, à son bouton « Afficher » et aux messages d'erreur.
3. **JavaScript** écoute le clic sur « Afficher », puis modifie le type du champ pour révéler ou masquer le texte.

Autre exemple : le HTML place trois filtres et les cartes d'actualité; le CSS dessine les filtres et cache une carte portant l'attribut `hidden`; le JavaScript choisit les cartes à afficher quand l'utilisateur clique sur un filtre.

## 8. Points à présenter à l'enseignant

1. Montrer la structure sémantique (`header`, `nav`, `main`, `section`, `article`, `footer`).
2. Montrer les fichiers séparés et expliquer le lien `style.css` et le chargement `script.js` avec `defer`.
3. Cliquer sur un filtre d'actualité et expliquer `data-filter` / `data-category`.
4. Activer le mode sombre et expliquer la classe `dark-theme` et les variables CSS.
5. Envoyer le formulaire avec des erreurs, puis avec des données d'exemple valides.
6. Montrer les boutons Afficher/Masquer et le bouton retour en haut.
7. Préciser explicitement que l'inscription et le contact sont simulés, sans serveur.
8. Rappeler que les intitulés, coordonnées et actualités sont à vérifier et ne sont pas des annonces officielles.

## 9. Résumé oral en français

> Bonjour, je vous présente mon projet de site web pour l'ESEF. C'est une maquette de portail étudiant réalisée uniquement avec HTML, CSS et JavaScript. Le HTML organise le contenu avec des sections sémantiques. Le CSS apporte une identité universitaire bleu et blanc et adapte les colonnes aux téléphones. Le JavaScript rend le site interactif : le menu mobile, le mode sombre, les filtres d'actualités, le retour en haut et la validation de formulaires. Le formulaire d'inscription est uniquement une simulation front-end : aucune donnée ni aucun mot de passe n'est envoyé à un serveur. Les informations sur les parcours et les coordonnées sont des exemples à confirmer auprès de l'établissement.

## 10. Questions possibles et réponses

**Pourquoi séparer HTML, CSS et JavaScript ?**  
Pour séparer le contenu, l'apparence et les interactions. Le code est plus facile à lire et à modifier.

**Est-ce une vraie inscription à l'ESEF ?**  
Non. C'est un exercice front-end. Il n'y a pas de serveur ni de base de données et aucune candidature n'est transmise.

**Où sont conservés les mots de passe ?**  
Nulle part. Le code les vérifie en mémoire puis réinitialise le formulaire; il ne les enregistre pas.

**À quoi sert `defer` ?**  
Le navigateur peut lire le HTML sans attendre l'exécution du fichier JavaScript. Le script s'exécute ensuite quand le document est prêt.

**Comment le site s'adapte-t-il au téléphone ?**  
Les règles `@media` modifient les grilles, réduisent les espacements et remplacent la navigation horizontale par un menu ouvrant.

**Comment fonctionne le filtre d'actualités ?**  
Le bouton choisi fournit une catégorie. JavaScript compare cette catégorie avec celle de chaque carte et masque les cartes qui ne correspondent pas.

**Pourquoi utiliser des balises sémantiques ?**  
Elles expliquent le rôle des parties de la page aux navigateurs, lecteurs d'écran, moteurs de recherche et développeurs.

**Les images sont-elles des photos réelles de l'ESEF ?**  
Non. Ce sont des illustrations SVG créées pour la maquette et clairement présentées comme illustratives.

**Quelles sont les limites du projet ?**  
Il n'y a ni comptes réels, ni serveur, ni stockage d'inscription. Il faudrait une API sécurisée et une base de données pour un vrai système.
