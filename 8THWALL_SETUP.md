# 🌐 AR.js Setup pour ARShop

## 📋 Important — Migration depuis 8thWall

8thWall a fermé le 28 février 2026. ARShop utilise maintenant **AR.js** — une solution 100% gratuite et open source, sans clé API requise.

## ✅ Avantages AR.js

✨ **Complètement gratuit** - Open source, aucune limite  
✨ **Pas de clé API** - Zéro configuration serveur  
✨ **Détection QR/Marqueurs** - Idéal pour votre flux produit  
✨ **Performant** - Fonctionne sur tous les navigateurs mobiles  
✨ **A-Frame intégré** - Même API que vous utilisez  

## 🚀 Démarrage rapide

```bash
# Démarrer l'app en développement
npm run dev

# Accéder à : http://localhost:5173
```

## 📱 Flux utilisateur

```
1. 📱 Ouvrir l'app
   ↓
2. 📷 Scanner QR Code du produit
   ↓
3. 🎯 Pointer la caméra vers le QR code
   ↓
4. 🪑 Le produit 3D apparaît SUR le QR code
   ↓
5. 🔄 Rotate + Zoom avec les gestes
```

## 🎯 Comment fonctionne AR.js

AR.js utilise la **détection de marqueurs** :

- **QR Code = marqueur** - Chaque QR code est un "marqueur" pour placer l'objet
- **Sans limite** - Créez autant de QR codes que vous voulez
- **Sans frais** - Générez des QR codes gratuitement

### Génération de QR codes

Pour vos produits, générez des QR codes avec vos IDs :

```bash
# Utiliser un générateur QR en ligne
# https://qr-code-generator.com/

# Format suggéré : product_ID
# Exemple : https://qr-server.com/api/qr?size=200x200&data=product_123
```

## 🔧 Technologies utilisées

| Tech | Version | Rôle |
|------|---------|------|
| **A-Frame** | 1.4.0 | Framework 3D |
| **AR.js** | Latest | Détection marqueurs/QR |
| **Three.js** | r128 | Moteur 3D |
| **React** | 19.0 | UI Framework |

## ⚙️ Configuration AR.js dans ARScene.jsx

```jsx
<a-scene
  embedded
  arjs="sourceType: webcam; debugUIEnabled: false; detectionMode: mono;"
  renderer="antialias: true; alpha: true; precision: mediump;"
>
  {/* Marqueur QR détection */}
  <a-marker type="barcode" value={productId}>
    {/* Model 3D */}
    <a-entity gltf-model={modelUrl} />
  </a-marker>
  
  <a-camera />
</a-scene>
```

## 📐 Modèles 3D supportés

- ✅ **.glb** (Gltf Binary) - Recommandé
- ✅ **.gltf** (Gltf JSON + binaires)
- ✅ **.fbx** (avec conversions)

**Optimisation :** Gardez les modèles sous 5MB pour la performance mobile.

## 🎨 Gestes supportés

| Geste | Fonction |
|-------|----------|
| 👆 Tap | Interagir |
| 🔄 Drag | Rotation |
| 🤲 Pinch | Zoom in/out |
| Boutons | Reset/Infos |

## ⚠️ Troubleshooting

### ❌ "Le QR code n'est pas détecté"
- Assurez-vous que le QR code est **clair et lisible**
- Évitez les reflets ou la mauvaise qualité d'image
- Testez avec un QR code plus grand (A4+)

### ❌ "Le modèle 3D ne s'affiche pas"
```bash
# Vérifier que le fichier existe
ls public/3d/

# Le fichier doit être accessibles via :
# http://localhost:5173/3d/object_0.glb
```

### ❌ "Performance mauvaise"
- Réduisez la complexité du modèle (vertices/polygones)
- Compressez les textures
- Testez sur un vrai téléphone, pas l'émulateur

### ❌ "Caméra ne marche pas"
- Assurez-vous que le navigateur a demandé la permission caméra
- Acceptez les permissions d'accès
- Testez sur mobile (Chrome, Safari mobile)

## 🔗 Ressources utiles

- [AR.js Documentation](https://ar-js-org.github.io/AR.js-Docs/)
- [A-Frame Documentation](https://aframe.io/docs/)
- [Générateur QR Code](https://qr-code-generator.com/)
- [Compilateur 3D en ligne](https://🌐gltf-viewer.donmccurdy.com/)

## 🚀 Production (HTTPS requis)

Pour déployer en production :

```bash
# Build production
npm run build

# Déployer sur un serveur HTTPS
# AR.js requiert HTTPS pour l'accès caméra
```

Services HTTPS gratuits :
- Vercel (recommandé pour React)
- Netlify
- GitHub Pages

## 📊 Comparaison AR.js vs alternatives

| Feature | AR.js | 8thWall | Mind AR |
|---------|-------|---------|---------|
| Prix | Gratuit | Payant (fermé) | Gratuit |
| QR & Marqueurs | ✅ | ✅ | ❌ |
| Surface detection | ❌ | ✅ | ❌ |
| Image recognition | ✅ | ✅ | ✅ |
| API requise | ❌ | ✅ (fermée) | ❌ |

**Conclusion :** AR.js est parfait pour votre cas d'usage (QR → Produit 3D).



