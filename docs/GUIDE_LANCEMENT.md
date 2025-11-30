# 🚀 Guide de Lancement - Portfolio Lucas

## ⚡ Lancement Rapide

### 1. Se positionner dans le bon dossier
```bash
cd /Users/lucashirschauer/Downloads/PortFolio/portfolio-lucas-modern
```

### 2. Installer les dépendances (si pas déjà fait)
```bash
npm install
```

### 3. Lancer le serveur de développement
```bash
npm run dev
```

### 4. Ouvrir dans le navigateur
```
http://localhost:5173/
```

## 🛑 Arrêter le serveur
Appuyer sur `Ctrl + C` dans le terminal où tourne le serveur.

## 🧭 Pages disponibles

- **/** → Accueil (Hero + modèle 3D interactif)
- **/about** → À propos (Bio + compétences + timeline)
- **/projects** → Grille de projets
- **/projects/race-lock** → Page détaillée Race&Lock (exemple)
- **/experiences** → Expériences professionnelles
- **/neural-map** → Neural Portfolio Map (réseau de neurones 3D)
- **/contact** → Contact + formulaire CV

## 🔧 Commandes Utiles

### Build de production
```bash
npm run build
```

### Prévisualiser le build
```bash
npm run preview
```

## 📂 Structure du Projet
```
portfolio-lucas-modern/
├── src/
│   ├── components/      # Composants réutilisables
│   ├── pages/          # Pages de l'application
│   ├── data/           # Données du graph neuronal
│   └── index.css       # Styles globaux
├── public/
│   ├── models/         # Modèle GLB (Model-Lucas-Casual.glb)
│   ├── images/         # Photos de profil
│   └── cv-lucas-hirschauer.pdf
├── package.json
└── dist/              # Build de production (après npm run build)
```

## ⚠️ Important
- Toujours lancer les commandes depuis le dossier `portfolio-lucas-modern`
- Le serveur tourne sur le port **5173** par défaut
- Si le port est occupé, Vite proposera automatiquement un autre port

## 🆕 Nouveau : Neural Portfolio Map

Une visualisation 3D interactive de tous tes projets, expériences et compétences sous forme de réseau de neurones.

Accès : http://localhost:5173/neural-map

Voir `NEURAL_MAP_GUIDE.md` pour plus de détails.
