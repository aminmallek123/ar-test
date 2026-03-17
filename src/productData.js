// Donnees fictives pour les produits de demo
export const products = {
  '1': {
    id: '1',
    name: 'Chaise Bureau Premium',
    price: 299.99,
    description: 'Chaise ergonomique haut de gamme pour bureau avec support lombaire réglable et accoudoirs ajustables.',
    modelUrl: '/3d/object_0.glb',
    specifications: {
      'Matériau': 'Cuir synthétique premium',
      'Hauteur': '110 cm (réglable)',
      'Couleurs': 'Noir, Gris, Blanc',
      'Poids max': '150 kg',
      'Garantie': '5 ans'
    },
    availability: {
      inStock: true,
      quantity: 15
    },
    image: 'https://via.placeholder.com/200'
  },
  '2': {
    id: '2',
    name: 'Lampe Design Moderne',
    price: 79.99,
    description: 'Lampe de table LED avec technologie touch et intensité réglable. Économie d\'énergie garantie.',
    modelUrl: '/3d/object_0.glb',
    specifications: {
      'Type': 'LED RGB',
      'Puissance': '12W',
      'Température couleur': '3000K-6500K',
      'Dimmable': 'Oui (1-100%)',
      'Certification': 'CE'
    },
    availability: {
      inStock: true,
      quantity: 42
    },
    image: 'https://via.placeholder.com/200'
  },
  '3': {
    id: '3',
    name: 'Bureau Maison Compact',
    price: 199.99,
    description: 'Bureau compact idéal pour petit espace. Surface de travail robuste avec rangement intégré.',
    modelUrl: '/3d/object_0.glb',
    specifications: {
      'Dimensions': '120cm x 60cm x 75cm',
      'Matériau': 'MDF + bois massif',
      'Poids': '25 kg',
      'Compartiments': '3 tiroirs + 2 étagères',
      'Assemblage': 'Facile (30 min)'
    },
    availability: {
      inStock: true,
      quantity: 8
    },
    image: 'https://via.placeholder.com/200'
  },
  '4': {
    id: '4',
    name: 'Plante Artificielle',
    price: 45.99,
    description: 'Plante artificielle très réaliste. Entretien zéro, décoration permanente.',
    modelUrl: '/3d/object_0.glb',
    specifications: {
      'Hauteur': '85 cm',
      'Matériau': 'Soie + plastique',
      'Pot': 'Céramique inclus',
      'Poids': '1.2 kg',
      'Style': 'Monstera'
    },
    availability: {
      inStock: false,
      quantity: 0
    },
    image: 'https://via.placeholder.com/200'
  },
  '5': {
    id: '5',
    name: 'Tapis Bureau Antidérapant',
    price: 34.99,
    description: 'Tapis de souris XXL avec surface douce et base antidérapante. Protection optimale.',
    modelUrl: '/3d/object_0.glb',
    specifications: {
      'Dimensions': '80cm x 30cm',
      'Épaisseur': '4mm',
      'Surface': 'Tissu microfibre',
      'Base': 'Caoutchouc naturel',
      'Couleurs': 'Noir, Gris, Bleu'
    },
    availability: {
      inStock: true,
      quantity: 25
    },
    image: 'https://via.placeholder.com/200'
  }
};

// Fonction pour récupérer un produit
export function getProduct(productId) {
  return products[productId] || null;
}

// Fonction pour obtenir tous les produits
export function getAllProducts() {
  return Object.values(products);
}

// Fonction pour rechercher des produits
export function searchProducts(query) {
  const lowercaseQuery = query.toLowerCase();
  return Object.values(products).filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery)
  );
}
