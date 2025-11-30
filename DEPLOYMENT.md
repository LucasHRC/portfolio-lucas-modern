# Guide de déploiement sur GitHub Pages

## ✅ Configuration terminée

Le projet est maintenant configuré pour être déployé automatiquement sur GitHub Pages.

## 📋 Étapes pour publier

### 1. Vérifier le nom du repository

**IMPORTANT** : Vérifiez que le `base` dans `vite.config.ts` correspond exactement au nom de votre repository GitHub.

Si votre repo s'appelle différemment de `portfolio-lucas-modern`, modifiez la ligne dans `vite.config.ts` :
```typescript
base: '/VOTRE_NOM_DE_REPO/', // Avec les slashes au début et à la fin
```

### 2. Créer le repository sur GitHub (si pas déjà fait)

1. Allez sur https://github.com/new
2. Nommez votre repository (ex: `portfolio-lucas-modern`)
3. **Ne cochez PAS** "Initialize with README" (vous avez déjà un README)
4. Cliquez sur "Create repository"

### 3. Ajouter le remote et pousser le code

Dans votre terminal, depuis le dossier `portfolio-lucas-modern` :

```bash
# Vérifier si le remote existe déjà
git remote -v

# Si le remote n'existe pas ou est incorrect, ajoutez-le :
git remote add origin https://github.com/VOTRE_USERNAME/VOTRE_REPO_NAME.git

# Ou si le remote existe déjà mais pointe vers le mauvais repo, modifiez-le :
git remote set-url origin https://github.com/VOTRE_USERNAME/VOTRE_REPO_NAME.git

# Ajouter tous les fichiers
git add .

# Faire le commit
git commit -m "Configure GitHub Pages deployment"

# Pousser sur GitHub
git push -u origin main
```

### 4. Activer GitHub Pages

1. Allez dans votre repository sur GitHub
2. Cliquez sur **Settings** (Paramètres) en haut à droite
3. Dans le menu de gauche, cliquez sur **Pages**
4. Sous **Source**, sélectionnez :
   - **Source** : `GitHub Actions`
5. Cliquez sur **Save** (Sauvegarder)

### 5. Vérifier le déploiement

- Le workflow GitHub Actions se déclenchera automatiquement après le push
- Allez dans l'onglet **Actions** de votre repository pour voir le déploiement en cours
- Une fois terminé, votre site sera accessible à :
  - `https://VOTRE_USERNAME.github.io/VOTRE_REPO_NAME/`

## 🔄 Déploiements automatiques

À chaque fois que vous poussez du code sur la branche `main`, le site sera automatiquement reconstruit et redéployé.

```bash
git add .
git commit -m "Description des modifications"
git push
```

## 🐛 Dépannage

### Le site ne se charge pas correctement

- Vérifiez que le `base` dans `vite.config.ts` correspond exactement au nom de votre repo
- Vérifiez que les assets se chargent (ouvrez la console du navigateur)
- Attendez quelques minutes après le push (le déploiement peut prendre 1-2 minutes)

### Les routes ne fonctionnent pas

- Vérifiez que vous utilisez `react-router-dom` avec le bon mode
- Les routes SPA devraient fonctionner automatiquement avec GitHub Pages

### Le workflow échoue

- Vérifiez l'onglet **Actions** pour voir les erreurs
- Assurez-vous que `package.json` contient bien le script `build`
- Vérifiez que toutes les dépendances sont dans `package.json`

## 📝 Notes importantes

- Le dossier `dist/` est généré automatiquement et ne doit **PAS** être commité (il est dans `.gitignore`)
- Le workflow GitHub Actions build le projet automatiquement
- Les fichiers dans `public/` sont copiés automatiquement dans `dist/` lors du build

## 🔗 Liens utiles

- Documentation GitHub Pages : https://docs.github.com/en/pages
- Documentation GitHub Actions : https://docs.github.com/en/actions
- Vite Deployment Guide : https://vitejs.dev/guide/static-deploy.html
