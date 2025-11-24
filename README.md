# Portfolio Lucas Hirschauer - Version Moderne

Portfolio professionnel moderne construit avec React, TypeScript, Three.js et TailwindCSS.

## 🚀 Démarrage rapide

```bash
# Installation des dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build
npm run preview
```

## 📁 Structure du projet

```
portfolio-lucas-modern/
├── src/
│   ├── components/        # Composants réutilisables
│   │   ├── Header.tsx    # Navigation
│   │   ├── Layout.tsx    # Layout principal
│   │   ├── Loading.tsx   # Écran de chargement
│   │   └── ThreeAvatar.tsx # Avatar 3D
│   ├── pages/            # Pages de l'application
│   │   ├── Home.tsx      # Page d'accueil
│   │   ├── About.tsx     # À propos
│   │   ├── Projects.tsx  # Projets
│   │   └── Contact.tsx   # Contact
│   ├── App.tsx           # Composant racine
│   ├── main.tsx          # Point d'entrée
│   └── index.css         # Styles globaux
├── public/
│   └── model/           # Dossier pour le modèle 3D (.glb)
└── index.html           # HTML principal
```

## 🎨 Personnalisation

### Ajouter votre photo de profil
1. Placez votre photo dans `public/images/profile.jpg`
2. Mettez à jour le composant dans `src/pages/About.tsx`

### Ajouter votre modèle 3D
1. Placez votre fichier `.glb` dans `public/model/avatar.glb`
2. Mettez à jour le chemin dans `src/components/ThreeAvatar.tsx`

### Modifier les couleurs
Les couleurs sont définies dans `tailwind.config.js`. La palette actuelle :
- Navy: #0A1A2F (couleur principale)
- Blanc et nuances de gris

## 🛠 Technologies utilisées

- **React** + **TypeScript** - Framework UI moderne
- **Vite** - Build tool ultra-rapide
- **TailwindCSS** - Styling utility-first
- **Three.js** + **React Three Fiber** - Rendu 3D
- **Framer Motion** + **GSAP** - Animations fluides
- **React Router** - Navigation SPA

## 📱 Responsive

Le portfolio est entièrement responsive avec :
- Navigation mobile avec menu burger
- Grilles adaptatives pour les projets
- Optimisation de la scène 3D pour mobile

## 🚀 Déploiement

Pour déployer sur Vercel :
```bash
npm run build
# Puis uploadez le dossier dist/ sur Vercel
```

## 📝 À faire

- [ ] Ajouter la photo de profil réelle
- [ ] Importer le modèle 3D GLB
- [ ] Configurer le formulaire de contact (backend)
- [ ] Ajouter des captures d'écran des projets
- [ ] Optimiser les performances sur mobile
- [ ] Ajouter Google Analytics

## 📄 License

© 2024 Lucas Hirschauer. Tous droits réservés.