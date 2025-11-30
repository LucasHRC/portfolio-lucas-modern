# Plan Ultra Détaillé - Traduction Complète du Site (FR/EN)

## 📋 Vue d'ensemble

**Objectif** : Traduire l'intégralité du site portfolio en français et anglais, toutes pages confondues.

**État actuel** :
- ✅ Pages principales traduites : Home, About, Portfolio, Contact, NeuralMap, Header
- ❌ Pages projets détaillées : textes en dur en français
- ❌ Composants : ProjectLayout avec textes en dur
- ❌ Quelques textes manquants dans Contact

---

## 🎯 Phase 1 : Audit et Préparation

### 1.1 Inventaire des pages à traduire

#### Pages principales (✅ Déjà traduites)
- [x] `src/pages/Home.tsx` - Utilise `useTranslation('common')`
- [x] `src/pages/About.tsx` - Utilise `useTranslation('common')`
- [x] `src/pages/Portfolio.tsx` - Utilise `useTranslation('common')`
- [x] `src/pages/Contact.tsx` - Utilise `useTranslation('common')` (mais 1 texte en dur)
- [x] `src/pages/NeuralMap.tsx` - Utilise `useTranslation('common')`
- [x] `src/components/Header.tsx` - Utilise `useTranslation('common')`

#### Pages projets détaillées (❌ À traduire)
- [ ] `src/pages/projects/RaceLock.tsx` - **~760 lignes, textes en dur**
- [ ] `src/pages/projects/Projet4hirschauer.tsx` - **~680 lignes, textes en dur**
- [ ] `src/pages/projects/STMicroelectronics.tsx` - **À vérifier**
- [ ] `src/pages/projects/Skyvioo.tsx` - **À vérifier**
- [ ] `src/pages/projects/InnovationDefense.tsx` - **À vérifier**
- [ ] `src/pages/projects/PianoPatch.tsx` - **À vérifier**
- [ ] `src/pages/projects/Microsoft2017.tsx` - **À vérifier**
- [ ] `src/pages/projects/Aquaboulevard.tsx` - **À vérifier**
- [ ] `src/pages/projects/Triathlon.tsx` - **À vérifier**

#### Composants (❌ À traduire)
- [ ] `src/components/ProjectLayout.tsx` - Breadcrumb, navigation (textes en dur)

### 1.2 Structure des fichiers de traduction

**Fichiers existants** :
- `src/locales/fr/common.json` - ~400 lignes
- `src/locales/en/common.json` - ~400 lignes

**Structure actuelle** :
```json
{
  "app": {...},
  "home": {...},
  "header": {...},
  "about": {...},
  "contact": {...},
  "projects": {...},
  "portfolio": {...},
  "neuralMap": {...},
  "project": {
    "triathlon": {...},
    "aquaboulevard": {...}
  }
}
```

**Structure à ajouter** :
```json
{
  "projectLayout": {
    "breadcrumb": {
      "home": "...",
      "projects": "...",
      "current": "..."
    },
    "navigation": {
      "prev": "...",
      "next": "...",
      "back": "..."
    }
  },
  "project": {
    "raceLock": {
      // Tous les textes de RaceLock.tsx
    },
    "fourHirschauer": {
      // Tous les textes de Projet4hirschauer.tsx
    },
    "stmicroelectronics": {...},
    "skyvioo": {...},
    "innovationDefense": {...},
    "pianopatch": {...},
    "microsoft2017": {...},
    "aquaboulevard": {...},
    "triathlon": {...}
  }
}
```

---

## 📝 Phase 2 : Extraction et Organisation des Textes

### 2.1 RaceLock.tsx - Textes à extraire

#### Sections principales :
1. **Hero & Logo**
   - Titre : "Race&Lock"
   - Sous-titre : "Cadenas vélo à triple usage — Co-inventeur avec Gaëtan Hirschauer"
   - Bouton : "Visiter le site Race&Lock"
   - Alt image : "Logo Race&Lock"

2. **Ma contribution (co-inventeur)**
   - Titre section : "Ma contribution (co-inventeur)"
   - 4 cartes :
     - "Conception 3D & R&D"
     - "Prototypage & Tests"
     - "Industrialisation"
     - "Propriété Intellectuelle & Communication"
   - Liste des points (6-7 par carte)

3. **L'origine du projet**
   - Titre : "L'origine du projet"
   - 3 paragraphes de storytelling

4. **Principe de fonctionnement**
   - Titre : "Principe de fonctionnement"
   - 4 cartes numérotées (1-4) avec explications
   - Section "Assemblage en 4 étapes" avec liste numérotée

5. **Un produit "3 en 1"**
   - Titre : "Un produit \"3 en 1\""
   - 3 cartes : Mode parking, Usage urbain, Usage sportif

6. **Les avantages Race&Lock**
   - Titre : "Les avantages Race&Lock"
   - 6 points avec checkmarks

7. **Résultats & Impact**
   - Titre : "Résultats & Impact"
   - 4 statistiques (Brevet, 50+ unités, 2023 Moovjee, 4 mentions)
   - Section "Présentations & Médias"
   - Section "Reconnaissance locale"
   - Textes modaux (zoom, fermer, etc.)

8. **Stack technique**
   - Titre : "Stack technique"
   - Liste de technologies (tags)

9. **Réflexion personnelle**
   - Titre : "Ce que Race&Lock m'a appris"
   - 3 paragraphes

**Estimation** : ~150-200 clés de traduction

### 2.2 Projet4hirschauer.tsx - Textes à extraire

#### Sections principales :
1. **Contexte et Navigation**
   - Titre : "Site public — 9 Babord & Tribord"
   - Sous-titre : "Écosystème digital complet pour la gestion locative"
   - Bouton : "← Naviguer à gauche"
   - Section contexte avec paragraphes

2. **Fonctionnalités principales**
   - Plusieurs sections avec titres et descriptions
   - Listes de fonctionnalités

3. **Stack technique**
   - Technologies utilisées

4. **Automatisations**
   - Descriptions des workflows

**Estimation** : ~100-150 clés de traduction

### 2.3 ProjectLayout.tsx - Textes à extraire

- Breadcrumb : "Accueil", "Projets"
- Navigation : "← Projet précédent", "Projet suivant →"
- Retour : "← Retour aux projets"

**Estimation** : ~5-7 clés de traduction

### 2.4 Contact.tsx - Textes manquants

- Ligne 62 : "Restons en contact" (en dur)

**Estimation** : 1 clé à corriger

---

## 🔧 Phase 3 : Implémentation Technique

### 3.1 Structure des clés de traduction

#### Convention de nommage :
```
project.{projectSlug}.{section}.{element}
```

**Exemples** :
- `project.raceLock.hero.title`
- `project.raceLock.hero.subtitle`
- `project.raceLock.contribution.title`
- `project.raceLock.contribution.conception3d.title`
- `project.raceLock.contribution.conception3d.items.0`
- `project.raceLock.origin.title`
- `project.raceLock.origin.p1`
- `project.raceLock.principle.title`
- `project.raceLock.principle.step1.title`
- `project.raceLock.principle.step1.description`
- `project.raceLock.threeInOne.title`
- `project.raceLock.threeInOne.parking.title`
- `project.raceLock.advantages.title`
- `project.raceLock.results.title`
- `project.raceLock.results.stats.patent.label`
- `project.raceLock.techStack.title`
- `project.raceLock.reflection.title`
- `project.raceLock.reflection.p1`

### 3.2 Modifications des composants

#### ProjectLayout.tsx
```typescript
// Avant
<Link to="/">Accueil</Link>
<span className="mx-2">›</span>
<Link to="/projects">Projets</Link>

// Après
const { t } = useTranslation('common')
<Link to="/">{t('projectLayout.breadcrumb.home')}</Link>
<span className="mx-2">›</span>
<Link to="/projects">{t('projectLayout.breadcrumb.projects')}</Link>
```

#### RaceLock.tsx
```typescript
// Avant
<h2 className="heading-3 text-navy-900 mb-6">Ma contribution (co-inventeur)</h2>

// Après
const { t } = useTranslation('common')
<h2 className="heading-3 text-navy-900 mb-6">{t('project.raceLock.contribution.title')}</h2>
```

### 3.3 Gestion des listes et tableaux

#### Pour les listes d'items :
```json
{
  "project": {
    "raceLock": {
      "contribution": {
        "conception3d": {
          "items": [
            "Modélisation 3D complète (Fusion 360, SolidWorks)",
            "Études mécaniques et contraintes d'usage",
            "..."
          ]
        }
      }
    }
  }
}
```

#### Utilisation dans le code :
```typescript
{(t(`project.raceLock.contribution.conception3d.items`, {
  returnObjects: true,
}) as string[]).map((item, i) => (
  <li key={i}>{item}</li>
))}
```

### 3.4 Gestion des textes avec interpolation

#### Pour les textes avec variables :
```json
{
  "project": {
    "raceLock": {
      "modal": {
        "zoomIndicator": "Zoom: {{percent}}% • Molette pour zoomer • Glisser pour déplacer"
      }
    }
  }
}
```

```typescript
{t('project.raceLock.modal.zoomIndicator', { percent: Math.round(zoom * 100) })}
```

---

## 📋 Phase 4 : Plan d'Exécution Détaillé

### Étape 1 : Correction Contact.tsx (5 min)
- [ ] Ajouter clé `contact.methods.title` dans FR et EN
- [ ] Remplacer texte en dur ligne 62

### Étape 2 : Traduction ProjectLayout.tsx (15 min)
- [ ] Ajouter section `projectLayout` dans `common.json` (FR)
- [ ] Ajouter section `projectLayout` dans `common.json` (EN)
- [ ] Modifier `ProjectLayout.tsx` pour utiliser `useTranslation`
- [ ] Tester navigation entre projets

### Étape 3 : Traduction RaceLock.tsx (2-3h)
- [ ] Extraire tous les textes et créer structure JSON
- [ ] Ajouter section `project.raceLock` dans `common.json` (FR)
- [ ] Traduire en anglais et ajouter dans `common.json` (EN)
- [ ] Modifier `RaceLock.tsx` pour utiliser `useTranslation`
- [ ] Remplacer tous les textes en dur
- [ ] Tester avec switch FR/EN
- [ ] Vérifier modals et interactions

### Étape 4 : Traduction Projet4hirschauer.tsx (2h)
- [ ] Extraire tous les textes
- [ ] Ajouter section `project.fourHirschauer` dans `common.json` (FR)
- [ ] Traduire en anglais
- [ ] Modifier `Projet4hirschauer.tsx`
- [ ] Tester

### Étape 5 : Audit des autres projets (1h)
- [ ] Lire chaque fichier projet restant
- [ ] Identifier textes en dur
- [ ] Créer liste exhaustive pour chaque projet

### Étape 6 : Traduction projets restants (4-6h)
Pour chaque projet :
- [ ] Extraire textes
- [ ] Créer structure JSON FR
- [ ] Traduire en EN
- [ ] Modifier composant
- [ ] Tester

**Projets à traiter** :
- [ ] STMicroelectronics.tsx
- [ ] Skyvioo.tsx
- [ ] InnovationDefense.tsx
- [ ] PianoPatch.tsx
- [ ] Microsoft2017.tsx
- [ ] Aquaboulevard.tsx
- [ ] Triathlon.tsx

### Étape 7 : Tests complets (1h)
- [ ] Tester toutes les pages en FR
- [ ] Tester toutes les pages en EN
- [ ] Vérifier switch de langue sur chaque page
- [ ] Vérifier navigation entre projets
- [ ] Vérifier modals et interactions
- [ ] Vérifier responsive
- [ ] Vérifier accessibilité (alt texts traduits)

### Étape 8 : Vérification finale (30 min)
- [ ] Relire toutes les traductions EN
- [ ] Vérifier cohérence terminologique
- [ ] Vérifier formatage (espaces, ponctuation)
- [ ] Vérifier que tous les textes sont traduits

---

## 🎨 Phase 5 : Détails par Projet

### RaceLock.tsx - Structure complète

```json
{
  "project": {
    "raceLock": {
      "hero": {
        "title": "Race&Lock",
        "subtitle": "Cadenas vélo à triple usage — Co-inventeur avec Gaëtan Hirschauer",
        "visitSite": "Visiter le site Race&Lock",
        "logoAlt": "Logo Race&Lock"
      },
      "contribution": {
        "title": "Ma contribution (co-inventeur)",
        "conception3d": {
          "title": "Conception 3D & R&D",
          "items": [
            "Modélisation 3D complète (Fusion 360, SolidWorks)",
            "Études mécaniques et contraintes d'usage",
            "Analyse des points de rupture et optimisation géométrique",
            "Design des dispositifs de serrage et tubes",
            "Ergonomie et positionnement des accoudoirs",
            "Simulations de résistance et validation CAO"
          ]
        },
        "prototyping": {
          "title": "Prototypage & Tests",
          "items": [
            "Prototypes FDM, SLA, multi-matériaux",
            "Tests de résistance mécanique en conditions réelles",
            "Tests d'usure et de durabilité",
            "Itérations rapides basées sur feedback utilisateurs",
            "Validation ergonomie position aérodynamique",
            "Optimisation des tolérances et ajustements"
          ]
        },
        "industrialization": {
          "title": "Industrialisation",
          "items": [
            "Sourcing fournisseurs métallurgie et usinage",
            "Montage pré-série (50+ unités)",
            "Installation sur vélos clients à Clamart",
            "Collecte retours utilisateurs et améliorations",
            "Optimisation processus de production",
            "Gestion qualité et contrôle dimensionnel"
          ]
        },
        "ip": {
          "title": "Propriété Intellectuelle & Communication",
          "items": [
            "Dépôt de brevet (co-inventeur avec Gaëtan)",
            "Branding et identité visuelle",
            "Pitch investisseurs (finaliste Moovjee 2023)",
            "Présentation salon Vélo in Paris",
            "Relations presse (Frandroid, etc.)"
          ]
        }
      },
      "origin": {
        "title": "L'origine du projet",
        "p1": "Mon frère Gaëtan et moi sommes triathlètes. Depuis des années, nous faisons tous nos déplacements en vélo — entraînements, compétitions, trajets quotidiens. Et comme beaucoup de cyclistes urbains, nous avons eu énormément de problèmes de vol de vélo, nous contraignant à utiliser des cadenas en U : plus lourds, plus encombrants, mais plus sécurisants.",
        "p2": "Le déclic est venu quand nous avons voulu adopter une position aérodynamique sur nos guidons pour mieux combattre le vent, même pour un simple trajet. Nous avons alors pensé : \"Et si on trouvait une solution pour accrocher ce cadenas sur le guidon ?\"",
        "p3": "L'idée était simple : donner une utilité au cadenas en U sur le vélo pour justifier son poids et équilibrer le vélo. Au lieu de le transporter comme un fardeau, pourquoi ne pas en faire un prolongateur de guidon fonctionnel ?"
      },
      "principle": {
        "title": "Principe de fonctionnement",
        "step1": {
          "title": "Plaque molletonnée (1)",
          "description": "Deux \"reposes bras\" composés d'une plaque molletonnée pour les coudes, fixés sur les petits tubes (3). Permettent de poser les coudes pour adopter une position plus efficace et aérodynamique sur le vélo."
        },
        "step2": {
          "title": "Cadenas en U (2)",
          "description": "Le cadenas en U classique. Ses deux extrémités sont insérées dans les petits tubes (3). Une fois verrouillé, il devient \"prisonnier\" et sert de prolongateur du guidon en posant les mains sur la partie arrondie de la forme en U."
        },
        "step3": {
          "title": "Petits tubes (3)",
          "description": "Deux petits tubes qui reçoivent les extrémités du cadenas en U (2). Ils sont assemblés avec les dispositifs de serrage (4) et supportent les reposes bras (1)."
        },
        "step4": {
          "title": "Dispositifs de serrage (4)",
          "description": "Deux dispositifs de serrage qui fixent l'ensemble sur le guidon du vélo. Ils maintiennent les petits tubes (3) et permettent l'installation/désinstallation rapide du système."
        },
        "assembly": {
          "title": "Assemblage en 4 étapes",
          "steps": [
            "Les 2 extrémités de la forme en U du cadenas (2) sont insérées dans 2 petits tubes (3) assemblés par 2 dispositifs de serrage sur le guidon (4).",
            "Les 2 dispositifs de serrage sur le guidon (4) sont fixés sur le guidon du vélo.",
            "2 \"reposes bras\" composés d'une plaque molletonnée pour les coudes (1) fixés sur les 2 petits tubes (3) permettent de poser les coudes pour adopter une position plus efficace en vélo.",
            "En faisant dépasser les 2 extrémités de la forme en U du cadenas (2) insérées dans les 2 petits tubes (3), on peut alors verrouiller la base du cadenas en U (2). Le cadenas en U (2) est alors prisonnier et sert de prolongateurs du guidon en posant les mains sur la partie arrondie de la forme en U (2)."
          ]
        }
      },
      "threeInOne": {
        "title": "Un produit \"3 en 1\"",
        "parking": {
          "title": "Mode parking",
          "description": "Le cadenas en U est l'antivol de vélo le plus robuste. En mode parking, Race&Lock sécurise votre vélo avec la même efficacité qu'un cadenas U classique."
        },
        "urban": {
          "title": "Usage urbain",
          "description": "Porte-bagage avant visible du conducteur, éclairage en avant du vélo, support de téléphone GPS déporté au centre du cadenas, brassard ou sacoche. Tout en surveillant vos affaires."
        },
        "sport": {
          "title": "Usage sportif",
          "description": "Prolongateur de guidon permettant une position aérodynamique et confortable. Les accoudoirs permettent de poser les coudes pour une meilleure efficacité contre le vent."
        }
      },
      "advantages": {
        "title": "Les avantages Race&Lock",
        "items": [
          "Fonction utile, sportive et esthétique au rangement de votre cadenas en U",
          "Porte-bagage visible du conducteur ou éclairage dégagé même avec un sac",
          "Téléphone GPS déporté au centre du cadenas en U, meilleure vue ergonomique et protégé",
          "Pas de risque de vol du prolongateur car, en mode parking, il est utilisé en cadenas",
          "Possibilité d'envisager un cadenas en U léger — l'effet dissuasif de la forme peut suffire",
          "Sécuriser son vélo n'a jamais été aussi agréable"
        ]
      },
      "results": {
        "title": "Résultats & Impact",
        "stats": {
          "patent": {
            "value": "1",
            "label": "Brevet déposé",
            "subtitle": "Co-inventeur"
          },
          "units": {
            "value": "50+",
            "label": "Unités pré-série",
            "subtitle": "Produites & installées"
          },
          "moovjee": {
            "value": "2023",
            "label": "Finaliste Moovjee",
            "subtitle": "Concours jeunes entrepreneurs"
          },
          "press": {
            "value": "4",
            "label": "Mentions presse",
            "subtitle": "Frandroid + 3 journaux locaux"
          }
        },
        "presentations": {
          "title": "Présentations & Médias",
          "veloParis": "Salon Vélo in Paris — Présentation du produit et démonstrations en direct",
          "frandroid": "Frandroid — Article de presse tech mentionnant Race&Lock comme innovation vélo",
          "moovjee": "Moovjee 2023 — Finaliste du concours jeunes entrepreneurs, pitch devant jury investisseurs"
        },
        "local": {
          "title": "Reconnaissance locale — Projet familial entrepreneurial",
          "description": "Race&Lock a été reconnu comme un projet familial entrepreneurial et a fait l'objet d'articles dans plusieurs journaux locaux des Hauts-de-Seine :",
          "clickToZoom": "Cliquez sur une image pour l'agrandir",
          "note": "Ces articles locaux ont mis en avant notre démarche entrepreneuriale familiale et l'innovation apportée par Race&Lock dans le domaine du vélo urbain."
        }
      },
      "techStack": {
        "title": "Stack technique",
        "items": [
          "Fusion 360",
          "SolidWorks",
          "Impression 3D FDM",
          "Impression 3D SLA",
          "Tests mécaniques",
          "CAO avancée",
          "Prototypage rapide",
          "Métallurgie",
          "Usinage",
          "Industrialisation"
        ]
      },
      "reflection": {
        "title": "Ce que Race&Lock m'a appris",
        "p1": "Race&Lock représente mon premier projet complet, du concept à l'industrialisation. En co-inventant avec mon frère Gaëtan, j'ai appris l'intégralité de la chaîne : R&D, modélisation 3D, prototypage, tests mécaniques, propriété intellectuelle, business model, présentation publique et relations presse.",
        "p2": "C'est aussi le projet qui m'a confirmé que l'innovation hardware était ma voie : transformer un problème quotidien (le poids du cadenas) en solution fonctionnelle (prolongateur aérodynamique) m'a montré le pouvoir de l'ingénierie créative et de la modélisation 3D.",
        "p3": "Aujourd'hui, Race&Lock est toujours en vente à Clamart, et chaque installation me rappelle que l'innovation naît souvent de problèmes simples qu'on transforme en opportunités."
      },
      "modal": {
        "zoom": "Zoomer",
        "zoomOut": "Dézoomer",
        "reset": "Reset",
        "close": "Fermer",
        "zoomIndicator": "Zoom: {{percent}}% • Molette pour zoomer • Glisser pour déplacer",
        "journalAlt": "Article de journal agrandi"
      },
      "video": {
        "notSupported": "Votre navigateur ne supporte pas la lecture de vidéos."
      }
    }
  }
}
```

---

## ✅ Checklist Finale

### Avant de commencer
- [ ] Backup des fichiers `common.json` actuels
- [ ] Créer branche Git : `git checkout -b feature/complete-translation`

### Pendant l'implémentation
- [ ] Suivre l'ordre des étapes
- [ ] Tester après chaque page traduite
- [ ] Vérifier que le switch FR/EN fonctionne
- [ ] Vérifier que tous les textes sont bien traduits

### Après l'implémentation
- [ ] Tests complets sur toutes les pages
- [ ] Vérification responsive
- [ ] Vérification accessibilité
- [ ] Relecture des traductions EN
- [ ] Commit et merge

---

## 📊 Estimation Totale

- **Temps estimé** : 12-15 heures
- **Clés de traduction** : ~500-700 nouvelles clés
- **Fichiers à modifier** : ~15 fichiers
- **Pages à traduire** : 9 pages projets + 1 composant

---

## 🎯 Priorités

1. **Haute priorité** : ProjectLayout (utilisé par tous les projets)
2. **Haute priorité** : RaceLock (projet phare, très détaillé)
3. **Moyenne priorité** : Projet4hirschauer (projet phare)
4. **Moyenne priorité** : Autres projets phares
5. **Basse priorité** : Projets secondaires

---

## 📝 Notes Importantes

- **Cohérence terminologique** : Utiliser les mêmes termes dans toutes les traductions (ex: "prototypage rapide" = "rapid prototyping")
- **Formatage** : Respecter les espaces, ponctuation, guillemets
- **Alt texts** : Tous les alt d'images doivent être traduits
- **Modals** : Textes des modals et boutons doivent être traduits
- **Interpolations** : Vérifier que les variables sont bien passées

---

**Date de création** : 2025-01-27
**Dernière mise à jour** : 2025-01-27


