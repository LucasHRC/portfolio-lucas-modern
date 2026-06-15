# Guide de déploiement sur Hostinger

## 📋 Étapes pour déployer sur Hostinger

### 1. Builder le projet

Dans votre terminal, depuis le dossier `portfolio-lucas-modern` :

```bash
npm run build
```

Cela va créer un dossier `dist/` contenant tous les fichiers optimisés pour la production.

### 2. Uploader sur Hostinger

#### Option A : Via File Manager (recommandé)

1. Connectez-vous à votre compte Hostinger
2. Allez dans **hPanel** → **Fichiers** → **Gestionnaire de fichiers**
3. Naviguez vers le dossier `public_html` de votre domaine
4. **Supprimez** tous les fichiers existants (si c'est un nouveau site)
5. **Uploadez** tout le contenu du dossier `dist/` :
   - Sélectionnez tous les fichiers dans `dist/`
   - Glissez-déposez ou utilisez le bouton "Upload"
   - **Important** : Uploadez le **contenu** de `dist/`, pas le dossier `dist/` lui-même
   - Assurez-vous que `index.html` est directement dans `public_html`

#### Option B : Via FTP

1. Utilisez un client FTP (FileZilla, Cyberduck, etc.)
2. Connectez-vous avec vos identifiants FTP Hostinger
3. Naviguez vers `/public_html`
4. Uploadez tout le contenu du dossier `dist/`

### 3. Vérifier le déploiement

- Visitez votre domaine (ex: `https://votredomaine.com`)
- Le site devrait être accessible

### 4. Mettre à jour le site

À chaque fois que vous modifiez le code :

```bash
# 1. Builder le projet
npm run build

# 2. Uploader le nouveau contenu de dist/ sur Hostinger
# (remplacez les anciens fichiers)
```

## ⚙️ Configuration

Le fichier `vite.config.ts` est configuré avec `base: '/'` pour un déploiement à la racine du domaine.

## 🔒 Sécurité

- Votre repository GitHub peut rester **privé**
- Seul le contenu du dossier `dist/` (fichiers compilés) est sur Hostinger
- Le code source reste sur votre machine et GitHub (privé)

## 📝 Notes importantes

- **Ne commitez JAMAIS** le dossier `dist/` (il est dans `.gitignore`)
- Le dossier `dist/` est généré à chaque `npm run build`
- Les fichiers dans `public/` (images, modèles 3D, etc.) sont automatiquement copiés dans `dist/` lors du build

## 🐛 Dépannage

### Le site ne se charge pas

- Vérifiez que `index.html` est bien dans `public_html` (pas dans un sous-dossier)
- Vérifiez les permissions des fichiers (doivent être en lecture pour tous)
- Vérifiez que les chemins des assets sont corrects (ouvrez la console du navigateur)

### Les routes ne fonctionnent pas

- Hostinger doit être configuré pour rediriger toutes les routes vers `index.html` (SPA)
- Créez un fichier `.htaccess` dans `public_html` avec :
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Les images/assets ne se chargent pas

- Vérifiez que le dossier `assets/` a été uploadé
- Vérifiez que les chemins dans le code sont relatifs (commencent par `/` ou `./`)






