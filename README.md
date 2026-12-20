# Trouve ton artisan

Plateforme de la région Auvergne-Rhône-Alpes qui permet aux particuliers de trouver un artisan près de chez eux.

L'utilisateur peut parcourir différentes catégories d'artisanat (Bâtiment, Alimentation, Services et Fabrication). Il a la possibilité de consulter la fiche de l'artisan qu'il souhaite et de le contacter via un formulaire de contact. Il peut également trouver un artisan précis en utilisant la barre de recherche.

## Liens

- **Site en ligne** : https://trouve-ton-artisan-35xm.onrender.com
- **API en ligne** : https://trouvetonartisanaura.alwaysdata.net/api (protégée par une clé)
- **Maquettes Figma** : https://www.figma.com/design/etOevlMMCP1F2ureoGa8wK/Trouve-ton-artisan?node-id=0-1&t=fNGCkDXGZAErT1rB-1

## Technologies utilisées

**Backend** :

- Node.js
- Express
- Sequelize
- MySQL
- Helmet
- CORS
- Express-rate-limit
- Nodemailer

**Frontend** :

- React
- Vite
- React Router
- Bootstrap
- Sass
- Validator

**Hébergement** :

- Render (front)
- alwaysdata (API et base de données)

**Outils** :

- Looping
- Figma
- Git et GitHub
- Postman
- Ethereal

## Structure du projet

- **`database/`** : les scripts SQL de la base de données
  - `creation.sql` crée les tables
  - `alimentation.sql` remplit les tables avec les catégories, les spécialités et les artisans

- **`backend/`** : l'API REST en Node.js et Express, organisée en routes, contrôleurs et services. Elle lit les données dans la base avec Sequelize et envoie les e-mails du formulaire de contact

- **`frontend/`** : l'application React, avec les pages, les composants, les styles Sass et le service qui appelle l'API

## Installation en local

### Prérequis

- Node.js (version 20 ou plus) et npm
- Un serveur MySQL ou MariaDB (par exemple avec XAMPP)
- Git

### 1. Récupérer le projet

    git clone https://github.com/AnneLaureVanetti/Trouve-ton-artisan.git
    cd Trouve-ton-artisan

### 2. Créer la base de données

1. Ouvrir phpMyAdmin (ou un autre client MySQL)
2. Exécuter `database/creation.sql`, qui crée la base et les tables
3. Exécuter `database/alimentation.sql`, qui ajoute les données
4. Créer un utilisateur MySQL qui a **uniquement le droit de lecture** (SELECT) sur cette base : l'API n'a besoin que de lire les données

### 3. Lancer le backend

    cd backend
    npm install

Créer un fichier `.env.dev` dans le dossier `backend` (voir la partie « Variables d'environnement »), puis :

    npm run dev

L'API est accessible sur http://localhost:3000/api

### 4. Lancer le frontend

Dans un **deuxième terminal** :

    cd frontend
    npm install

Créer un fichier `.env` dans le dossier `frontend` (voir la partie « Variables d'environnement »), puis :

    npm run dev

Le site est accessible sur http://localhost:5173

## Variables d'environnement

Les fichiers `.env` contiennent des informations secrètes : ils ne sont **jamais envoyés sur GitHub** (ils sont listés dans le `.gitignore`). Il faut donc les créer soi-même.

### Backend : `backend/.env.dev`

- `PORT` : port de l'API en local (exemple : 3000)
- `DB_HOST` : adresse du serveur MySQL
- `DB_PORT` : port de MySQL (3306 par défaut)
- `DB_NAME` : nom de la base de données
- `DB_USER` : utilisateur MySQL (avec le droit de lecture uniquement)
- `DB_PASSWORD` : mot de passe de cet utilisateur
- `API_KEY` : clé que le frontend doit envoyer pour accéder à l'API
- `FRONT_URL` : adresse du frontend autorisée par CORS (exemple : http://localhost:5173)
- `SMTP_HOST` : serveur d'envoi des e-mails
- `SMTP_PORT` : port du serveur d'envoi
- `SMTP_USER` : identifiant du compte d'envoi
- `SMTP_PASSWORD` : mot de passe du compte d'envoi
- `MAIL_FROM` : adresse d'expédition des messages

### Frontend : `frontend/.env`

- `VITE_API_URL` : adresse de l'API (exemple : http://localhost:3000/api)
- `VITE_API_KEY` : la même clé que `API_KEY` dans le backend

## Ressources

- **Logo et favicon** : fournis avec le brief du projet
- **Police** : Graphik (version d'essai). Elle ne contient pas les lettres accentuées ni certains signes : ils s'affichent dans la police de secours, Arial
- **Icônes** : Bootstrap Icons
- **Photos** : images libres de droits provenant d'Unsplash
- **Illustrations** (page 404 et pages en construction) : Pixels.Market (ManyPixels)

## Tester le formulaire de contact

Le projet utilise **Ethereal**, une fausse boîte mail de test : les messages envoyés par le formulaire sont capturés et **ne sont jamais envoyés** aux vrais artisans.

1. Créer un compte de test sur https://ethereal.email (bouton « Create Ethereal Account »)
2. Recopier les informations SMTP affichées dans les variables `SMTP_*` du fichier `backend/.env.dev`
3. Relancer le backend, puis envoyer un message depuis la fiche d'un artisan
4. Consulter le message reçu dans l'onglet « Messages » du site Ethereal