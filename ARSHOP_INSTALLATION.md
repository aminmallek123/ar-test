# 🏪 ARShop - Visualiseur de Produits en Réalité Augmentée

## 📋 Vue d'ensemble

ARShop est une application web React permettant aux utilisateurs de visualiser des produits en réalité augmentée directement dans leur navigateur, sans installation d'application native.

### ✨ Fonctionnalités principales

- 📱 **Scanner QR Code** - Scannez un code QR pour identifier un produit
- 🌍 **Visualisation AR** - Voir le modèle 3D du produit sur une surface réelle
- 👆 **Contrôles intuitifs** - Rotation, zoom, et repositionnement tactile
- 📋 **Informations produit** - Voir les spécifications, prix, et disponibilité
- 🎨 **Interface moderne** - Design responsive et animations fluides
- ⌨️ **Entrée manuelle** - Accès direct aux produits sans scanner

---

## 🛠️ Installation

### Prérequis
- Node.js 16+ 
- npm ou yarn
- Navigateur moderne (Chrome Android ou Safari iOS recommandé)
- Accès HTTPS (obligatoire pour la caméra)

### Étapes d'installation

```bash
# 1. Cloner ou télécharger le projet
cd c:\atelier-react\vite-project

# 2. Installer les dépendances (si pas encore fait)
npm install

# 3. Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

---

## 📱 Utilisation

### Flux utilisateur complet

1. **Accueil** - Parcourez le catalogue de produits
2. **Scanner QR** - Cliquez sur "Scanner QR Code" pour lancer le scanner
3. **Sélection produit** - Scannez un code QR ou entrez l'ID produit manuellement
4. **Scène AR** - Le modèle 3D apparaît sur votre écran
5. **Interaction** - Utilisez les contrôles pour manipuler le modèle
6. **Infos produit** - Cliquez sur "ℹ️ Infos" pour voir les détails

### Codes QR de test

Format : `product:1` à `product:5`

Exemples de codes à scanner :
- `product:1` - Chaise Bureau Premium
- `product:2` - Lampe Design Moderne
- `product:3` - Bureau Maison Compact
- `product:4` - Plante Artificielle
- `product:5` - Tapis Bureau Antidérapant

### Contrôles AR

| Action | Contrôle |
|--------|----------|
| **Rotation** | Cliquez sur 🔄 Rotation ou glissez avec un doigt |
| **Zoom** | Cliquez sur 🔍 +/- ou pinch avec deux doigts |
| **Repositionner** | Glissez l'objet avec votre doigt |
| **Réinitialiser** | Cliquez sur ↺ Reset |

---

## 📁 Structure du projet

```
src/
├── App.jsx                    # Composant principal avec routeur
├── App.css                    # Styles globaux
├── ProductCatalog.jsx         # Page d'accueil avec catalog
├── ProductCatalog.css
├── QRScanner.jsx              # Scanner QR Code
├── QRScanner.css
├── ARScene.jsx                # Scène AR principale
├── ARScene.css
├── ProductInfo.jsx            # Overlay d'informations produit
├── ProductInfo.css
├── ProductControls.jsx        # Boutons de contrôle AR
├── ProductControls.css
├── LoadingScreen.jsx          # Écran de chargement
├── LoadingScreen.css
├── productData.js             # Données des produits
├── index.css                  # Styles de base
└── main.jsx                   # Point d'entrée
```

---

## 🧩 Composants React

### ProductCatalog
- **Rôle** : Page d'accueil avec liste des produits
- **Props** : Aucune
- **État** : showQRScanner (booléen)

### QRScanner
- **Rôle** : Interface de scan QR Code
- **Dépendances** : html5-qrcode
- **Navigation** : Redirige vers `/ar/:productId`

### ARScene
- **Rôle** : Scène AR principale avec A-Frame
- **Props** : productId (depuis URL)
- **État** : product, loading, showInfo, autoRotate
- **Dépendances** : ar.js, aframe

### ProductInfo
- **Rôle** : Affiche les détails du produit
- **Props** : product (objet), onClose (fonction)

### ProductControls
- **Rôle** : Boutons pour manipuler le modèle AR
- **Props** : onRotate, onZoom, onReset (fonctions)

### LoadingScreen
- **Rôle** : Écran de chargement
- **Props** : message (texte)

---

## 📊 Données des produits

Les produits sont définis dans `productData.js` :

```javascript
{
  id: '1',
  name: 'Chaise Bureau Premium',
  price: 299.99,
  description: '...',
  modelUrl: 'https://...',
  specifications: { /* ... */ },
  availability: {
    inStock: true,
    quantity: 15
  }
}
```

### Ajouter un nouveau produit

1. Ouvrez `src/productData.js`
2. Ajoutez une nouvelle entrée au dictionnaire `products` :

```javascript
'6': {
  id: '6',
  name: 'Votre produit',
  price: 99.99,
  description: 'Description...',
  modelUrl: 'https://votre-url-modele.glb',
  specifications: { /* ... */ },
  availability: {
    inStock: true,
    quantity: 10
  }
}
```

---

## 🔗 Formats de modèles 3D supportés

- **GLB** (GLTF binary) - Recommandé ⭐
- **GLTF** (JSON + textures)
- **OBJ** (avec MTL)

### Sources de modèles 3D gratuits

- [Sketchfab](https://sketchfab.com) - Modèles 3D libres
- [TurboSquid Free](https://www.turbosquid.com/Search/3D-Models/free) 
- [CGTrader](https://www.cgtrader.com)
- [Ready Player Me](https://readyplayer.me) - Avatars

---

## 🌐 Compatibilité

| Navigateur | Support | Notes |
|-----------|---------|-------|
| Chrome Android | ✅ Complet | Idéal |
| Safari iOS 14+ | ✅ Complet | Requiert HTTPS |
| Firefox Android | ✅ Complet | |
| Samsung Internet | ✅ Complet | |
| Safari Desktop | ⚠️ Limité | Sans AR |
| Chrome Desktop | ⚠️ Limité | Mode de développement |

---

## 🔒 Sécurité et confidentialité

- ✅ Aucune donnée utilisateur n'est collectée
- ✅ Caméra disponible uniquement sur HTTPS
- ✅ Les modèles sont chargés de serveurs sécurisés
- ✅ Pas d'authentification requise

---

## 📦 Dépendances principales

| Package | Version | Usage |
|---------|---------|-------|
| react | ^19.0.0 | Framework UI |
| react-dom | ^19.0.0 | Rendu React |
| react-router-dom | ^6.x | Routage |
| aframe | ^1.4.0 | Rendu 3D WebGL |
| ar.js | latest | WebAR |
| three | ^r127+ | Moteur 3D |
| html5-qrcode | ^2.x | Scanner QR |

---

## 🚀 Déploiement

### Vite Build

```bash
npm run build
```

Cela créera un dossier `dist/` avec la version optimisée.

### Déploiement en production

Options recommandées :
- **Vercel** - Déploiement instantané
- **Netlify** - Gratuit et simple
- **GitHub Pages** - Pour projets public
- **Votre serveur** - Avec HTTPS obligatoire

### Important pour le déploiement

⚠️ **L'accès à la caméra nécessite HTTPS** en production.

```bash
# Générer un certificat SSL pour le développement local
npm run dev -- --https
```

---

## 🐛 Dépannage

### Problème : Caméra ne fonctionne pas

**Solution :**
- Vérifiez que vous utilisez HTTPS (ou localhost)
- Vérifiez les permissions caméra du navigateur
- Rechargez la page et accordez l'accès caméra

### Problème : Modèle 3D ne s'affiche pas

**Solution :**
- Vérifiez l'URL du modèle est accessible
- Assurez-vous que c'est un fichier GLB/GLTF valide
- Testez avec un modèle public comme :
  ```
  https://models.readyplayer.me/63639c0fb16b410011b19bef.glb
  ```

### Problème : Scanner QR ne fonctionne pas

**Solution :**
- Vérifiez les permissions caméra
- Assurez-vous d'une bonne luminosité
- Tenez le code QR à 15-20cm de la caméra
- Essayez l'entrée manuelle d'ID produit

---

## 📝 Variables d'environnement

Créez un fichier `.env` à la racine :

```env
VITE_API_URL=https://votre-api.com
VITE_MODEL_BASE_URL=https://cdn-modeles.com/
```

Utilisation dans le code :

```javascript
const modelUrl = `${import.meta.env.VITE_MODEL_BASE_URL}${productId}.glb`
```

---

## 🤝 Contribution

Les contributions sont bienvenues ! Pour contribuer :

1. Forkez le projet
2. Créez une branche (`git checkout -b feature/amazing-feature`)
3. Committez vos changements (`git commit -m 'Add amazing feature'`)
4. Poussez vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Ce projet est sous licence MIT.

---

## 📞 Support

Pour les questions ou problèmes :
- 📧 Email : support@yourcompany.com
- 🐛 Issues : GitHub Issues
- 💬 Discussions : GitHub Discussions

---

## 🎯 Feuille de route

- [ ] Intégration API backend
- [ ] Authentification utilisateur
- [ ] Panier d'achat
- [ ] Système de notation/avis
- [ ] Support WebXR complet
- [ ] Partage de scènes AR
- [ ] Analytics et tracking
- [ ] Multi-langues

---

**Créé avec ❤️ pour les amateurs de réalité augmentée**
