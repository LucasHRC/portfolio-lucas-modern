# 🧠 Neural Portfolio Map - Guide d'utilisation

## Qu'est-ce que c'est ?

La **Neural Portfolio Map** est une visualisation 3D interactive qui représente tous tes projets, expériences et compétences sous forme de **réseau de neurones**.

## Comment y accéder ?

1. Lance le portfolio :
```bash
cd /Users/lucashirschauer/Downloads/PortFolio/portfolio-lucas-modern
npm run dev
```

2. Va sur http://localhost:5173/neural-map

3. Tu peux aussi cliquer sur **"Neural Map"** dans le menu de navigation

## Comment ça fonctionne ?

### Les noeuds (neurones)

- **Bleu électrique** (#4F7FF0) = Projets personnels
- **Vert/Cyan** (#00D4AA) = Expériences professionnelles  
- **Rose/Magenta** (#FF6B9D) = Compétences

### Les liens (synapses)

Chaque projet/expérience est relié aux compétences qu'il mobilise.

### Interactions

#### Navigation 3D
- **Drag souris** : Tourner autour du réseau
- **Scroll** : Zoomer / dézoomer
- **Touch mobile** : Rotation tactile

#### Hover sur un noeud
- Le noeud grossit légèrement
- Tooltip s'affiche avec :
  - Type (Projet / Expérience / Compétence)
  - Nom
  - Description courte

#### Click sur un noeud

**Si SKILL (compétence)** :
- Panneau latéral s'ouvre à droite
- Liste tous les projets/expériences utilisant cette compétence
- Les noeuds connectés sont surlignés dans le graph
- Les autres noeuds sont atténués (dim)

**Si PROJECT ou EXPERIENCE** :
- Panneau latéral s'ouvre
- Affiche la description complète
- Bouton "Voir la page complète" → redirige vers `/projects/[slug]`

## Architecture technique

### Fichiers créés

1. **`src/data/neuralGraphData.ts`**
   - Définition des noeuds (projets, expériences, compétences)
   - Définition des liens entre noeuds
   - Couleurs par type
   - Fonction `getConnectedNodes()`

2. **`src/pages/NeuralMap.tsx`**
   - Scène Three.js fullscreen
   - OrbitControls pour navigation
   - Raycaster pour interactions hover/click
   - Overlay UI (titre, légende, panneau latéral)
   - Animations de respiration sur les noeuds

### Données actuelles

**10 Compétences** (SKILL) :
- IA & LLMs
- Automatisation & n8n
- Supabase & SQL
- Three.js & Web 3D
- Prototypage 3D & CAO
- Impression 3D & Fabrication
- IoT & Mécatronique
- R&D & Innovation
- Dev Web
- Cloud & Docker

**6 Projets** (PROJECT) :
- Race&Lock
- Plateforme 4hirschauer
- 24H Innovation Défense
- PianoPatch
- MyDailyAgent
- Immich Cloud Photo

**2 Expériences** (EXPERIENCE) :
- CRM Skyvioo
- STMicroelectronics IoT

## Personnalisation

### Ajouter un nouveau projet

Édite `src/data/neuralGraphData.ts` :

1. Ajoute un objet dans `projectNodes` :
```typescript
{
  id: 'proj-mon-projet',
  label: 'Mon Nouveau Projet',
  type: 'PROJECT',
  slug: 'mon-projet',
  descriptionShort: 'Description courte',
  descriptionLong: 'Description détaillée...',
}
```

2. Ajoute les liens avec les compétences dans `graphEdges` :
```typescript
{ sourceId: 'proj-mon-projet', targetId: 'skill-ia' },
{ sourceId: 'proj-mon-projet', targetId: 'skill-web' },
```

3. Recharge la page → le nouveau noeud apparaît automatiquement

### Ajouter une nouvelle compétence

Même principe dans `skillNodes` + connecter aux projets existants dans `graphEdges`.

## Améliorations futures possibles

- Ajouter une barre de recherche pour filtrer les noeuds
- Ajouter un bouton "Réinitialiser la vue"
- Permettre de réorganiser les noeuds manuellement (drag & drop 3D)
- Ajouter des particules pour l'ambiance
- Animation d'intro (noeuds qui apparaissent progressivement)
- Mode "Focus" qui isole un sous-graph
- Export du graph en image PNG

## Design

La Neural Map garde la DA moderne du portfolio :
- Fond bleu marine foncé (#0A1A2F)
- Fog pour donner de la profondeur
- Animations douces (respiration des noeuds)
- UI overlay minimaliste (légende, titre, panneau latéral)
- Pas de surcharge visuelle, focus sur la structure du réseau

