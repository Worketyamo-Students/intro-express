# Serveur HTTP Node.js

Un serveur HTTP simple construit avec Node.js natif (module `http`), sans framework externe.

## Description

Ce projet est un serveur HTTP minimaliste qui écoute les requêtes entrantes et retourne des réponses textuelles selon la route demandée.

## Prérequis

- [Node.js](https://nodejs.org/) v14+
- npm

## Installation

```bash
npm install
```

## Lancement

```bash
npm start
```

Le serveur démarre sur le port **3000**.

## Routes disponibles

| Méthode | Route   | Description               |
|---------|---------|---------------------------|
| GET     | `/post` | Retourne un message de bienvenue sur les posts |

## Technologies utilisées

- **Node.js** — environnement d'exécution JavaScript côté serveur
- **module `http`** — module natif Node.js pour créer un serveur HTTP
- **nodemon** — redémarrage automatique du serveur lors des modifications de fichiers
- **ES Modules** (`import`/`export`) — syntaxe moderne JavaScript
