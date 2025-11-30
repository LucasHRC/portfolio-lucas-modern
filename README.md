# Portfolio Lucas Hirschauer

Portfolio professionnel moderne présentant les projets, expériences et compétences de Lucas Hirschauer. Site web interactif avec visualisation 3D et navigation fluide.

## Objectif

Ce site présente un portfolio professionnel complet incluant :
- Projets techniques et entrepreneuriaux
- Expériences professionnelles
- Compétences en ingénierie, développement et innovation
- Visualisation interactive sous forme de réseau de neurones 3D

## Technologies utilisées

- React 19 avec TypeScript
- Vite pour le build et le développement
- Three.js et React Three Fiber pour les visualisations 3D
- TailwindCSS pour le styling
- React Router pour la navigation
- Framer Motion et GSAP pour les animations
- i18next pour l'internationalisation (FR/EN)

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

Le site sera accessible sur http://localhost:5173

## Build de production

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`

## Prévisualisation du build

```bash
npm run preview
```

## Structure du projet

```
portfolio-lucas-modern/
├── src/
│   ├── components/      # Composants réutilisables
│   ├── pages/          # Pages de l'application
│   ├── data/           # Données du graph neuronal
│   ├── locales/        # Traductions (FR/EN)
│   └── utils/          # Utilitaires
├── public/
│   ├── images/         # Images et photos
│   ├── models/         # Modèles 3D
│   └── cv/             # Curriculum Vitae
└── docs/               # Documentation du projet
```

## Commandes disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Crée le build de production
- `npm run preview` - Prévisualise le build de production
- `npm run lint` - Vérifie le code avec ESLint

## Licence

Copyright 2024 Lucas Hirschauer. Tous droits réservés.
