# 🏗️ Architecture du Portfolio - Comment ça fonctionne

## 📋 Vue d'ensemble

Portfolio moderne construit avec **React + TypeScript + Vite**, utilisant **Three.js** pour l'avatar 3D et **TailwindCSS** pour le styling. Architecture modulaire et maintenable.

## 🗂️ Structure des fichiers

```
portfolio-lucas-modern/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── Header.tsx       # Navigation sticky avec menu mobile
│   │   ├── Layout.tsx       # Layout principal avec animations
│   │   ├── Loading.tsx      # Écran de chargement
│   │   └── ThreeAvatar.tsx   # Composant 3D avec Three.js
│   ├── pages/               # Pages de l'application
│   │   ├── Home.tsx         # Page d'accueil avec hero
│   │   ├── About.tsx        # Section À propos avec compétences
│   │   ├── Projects.tsx     # Grille de projets expandables
│   │   └── Contact.tsx       # Formulaire de contact
│   ├── App.tsx              # Composant racine avec routing
│   ├── main.tsx             # Point d'entrée React
│   └── index.css            # Styles globaux Tailwind
├── public/
│   └── model/              # Dossier pour assets 3D (.glb)
├── index.html              # HTML principal
├── tailwind.config.js       # Configuration Tailwind
├── postcss.config.js        # Configuration PostCSS
└── vite.config.ts          # Configuration Vite
```

## 🔄 Flux de données

### 1. Point d'entrée (`main.tsx`)
- Monte l'application React dans le DOM
- Importe les styles globaux

### 2. Composant racine (`App.tsx`)
- Configure React Router pour la navigation SPA
- Lazy loading des pages pour optimiser les performances
- Suspense pour gérer le chargement asynchrone

### 3. Layout (`Layout.tsx`)
- Enveloppe toutes les pages
- Contient le Header (navigation)
- Animations d'entrée avec Framer Motion

### 4. Pages
Chaque page est un composant React indépendant avec :
- Animations GSAP au scroll
- Contenu structuré
- Responsive design

## 🎨 Système de design

### Palette de couleurs
- **Navy 900** (`#0A1A2F`) : Couleur principale
- **Navy 800-500** : Variations pour les accents
- **Slate 50-200** : Nuances de gris clair
- **Blanc** : Fond principal

### Typographie
- **Police** : Inter (Google Fonts)
- **Tailles** : Système de classes Tailwind (text-xl, text-2xl, etc.)
- **Hiérarchie** : `.heading-1`, `.heading-2`, `.heading-3`

### Composants réutilisables
- `.card` : Cards avec hover effects
- `.btn-primary` : Boutons principaux
- `.btn-secondary` : Boutons secondaires
- `.container` : Conteneur centré avec padding responsive

## 🎭 Animations

### GSAP (GreenSock)
- **ScrollTrigger** : Animations déclenchées au scroll
- **Timeline** : Séquences d'animations coordonnées
- Utilisé dans : `Home.tsx`, `About.tsx`

### Framer Motion
- **Transitions de page** : Fade in/out entre les routes
- **Hover effects** : Interactions au survol
- **Mobile menu** : Animation du burger menu
- Utilisé dans : `Header.tsx`, `Layout.tsx`, `Projects.tsx`

## 🎮 Three.js - Avatar 3D

### Architecture (`ThreeAvatar.tsx`)
```typescript
Canvas (React Three Fiber)
├── Lights
│   ├── AmbientLight (lumière globale)
│   ├── DirectionalLight (lumière principale)
│   └── PointLights (accents colorés)
├── Model (GLB)
├── ContactShadows (ombres au sol)
├── Environment (HDRI pour réflexions)
└── OrbitControls (interaction utilisateur)
```

### Contrôles
- **Rotation automatique** : `autoRotate` activé
- **Zoom** : Molette de la souris (min: 2, max: 8)
- **Rotation manuelle** : Drag avec la souris
- **Pan désactivé** : Pour éviter les déplacements accidentels

### Performance
- **Antialiasing** : Activé pour un rendu net
- **Shadows** : Activées mais optimisées
- **Lazy loading** : Suspense pour le chargement du modèle

## 🧭 Navigation (React Router)

### Routes
- `/` → Page d'accueil (Home)
- `/about` → Section À propos
- `/projects` → Grille de projets
- `/contact` → Formulaire de contact

### Header
- **Sticky** : Reste visible au scroll
- **Indicateur actif** : Souligne la page courante
- **Menu mobile** : Burger menu avec animation
- **Backdrop blur** : Effet glassmorphism au scroll

## 📱 Responsive Design

### Breakpoints Tailwind
- **sm** : 640px (tablettes)
- **md** : 768px (tablettes landscape)
- **lg** : 1024px (desktop)
- **xl** : 1280px (large desktop)

### Adaptations
- **Navigation** : Menu burger sur mobile
- **Grilles** : Colonnes adaptatives (1 → 2 → 3)
- **Typographie** : Tailles réduites sur mobile
- **3D Scene** : Hauteur réduite sur petits écrans

## 🎯 Gestion d'état

### État local (useState)
- **Header** : Menu mobile ouvert/fermé
- **Projects** : Projet sélectionné pour expansion
- **Contact** : Données du formulaire

### Pas de state management global
- Architecture simple sans Redux/Zustand
- État partagé via props si nécessaire
- React Router pour la navigation

## 🔧 Configuration

### Vite
- **HMR** : Hot Module Replacement pour développement rapide
- **Code splitting** : Automatique avec lazy loading
- **Optimisation** : Tree shaking et minification en production

### TailwindCSS
- **Purge** : Supprime les classes non utilisées
- **JIT** : Just-In-Time compiler pour performances
- **Custom utilities** : Classes personnalisées dans `index.css`

### TypeScript
- **Strict mode** : Activé pour la sécurité des types
- **Interfaces** : Types définis pour les props
- **Type inference** : Utilisé au maximum

## 📦 Dépendances principales

### Core
- `react` + `react-dom` : Framework UI
- `react-router-dom` : Navigation SPA
- `typescript` : Typage statique

### Styling
- `tailwindcss` : Framework CSS utility-first
- `postcss` + `autoprefixer` : Traitement CSS

### 3D
- `three` : Bibliothèque 3D
- `@react-three/fiber` : Wrapper React pour Three.js
- `@react-three/drei` : Helpers et composants 3D

### Animations
- `gsap` : Animations avancées
- `framer-motion` : Animations React

## 🚀 Build & Déploiement

### Développement
```bash
npm run dev
```
- Serveur Vite sur `localhost:5173`
- HMR activé
- Source maps pour debug

### Production
```bash
npm run build
```
- Build optimisé dans `dist/`
- Code minifié
- Assets optimisés
- Code splitting automatique

### Preview
```bash
npm run preview
```
- Test du build de production localement

## 🔍 Points d'extension

### Ajouter une nouvelle page
1. Créer `src/pages/NouvellePage.tsx`
2. Ajouter la route dans `App.tsx`
3. Ajouter le lien dans `Header.tsx`

### Modifier le modèle 3D
1. Placer le fichier `.glb` dans `public/model/`
2. Mettre à jour le chemin dans `ThreeAvatar.tsx`
3. Ajuster la position/échelle si nécessaire

### Personnaliser les couleurs
1. Modifier `tailwind.config.js` (section `colors`)
2. Les changements s'appliquent automatiquement

### Ajouter des animations
- **GSAP** : Pour animations complexes au scroll
- **Framer Motion** : Pour animations de composants React

## 🐛 Debug

### Console React
- Installer l'extension React DevTools
- Inspecter les composants et leur état

### Console Three.js
- `window.THREE` disponible dans la console
- Inspecter la scène 3D

### Performance
- React DevTools Profiler
- Chrome DevTools Performance
- Lighthouse pour audit complet

## 📝 Bonnes pratiques

1. **Composants modulaires** : Un composant = une responsabilité
2. **TypeScript strict** : Typer toutes les props et fonctions
3. **Tailwind classes** : Utiliser les classes utilitaires plutôt que du CSS custom
4. **Lazy loading** : Charger les pages à la demande
5. **Accessibilité** : Labels, ARIA, navigation clavier
6. **Performance** : Optimiser les images et assets 3D
7. **SEO** : Meta tags dans `index.html`

## 🔮 Améliorations futures possibles

- **Backend** : API pour le formulaire de contact
- **CMS** : Headless CMS pour gérer le contenu
- **Analytics** : Google Analytics ou Plausible
- **i18n** : Support multilingue (FR/EN)
- **Dark mode** : Thème sombre/clair
- **PWA** : Service Worker pour mode offline
- **Tests** : Jest + React Testing Library
