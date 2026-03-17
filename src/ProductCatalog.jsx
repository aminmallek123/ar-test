import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductCatalog.css';
import { getAllProducts } from './productData';

export default function ProductCatalog() {
  const navigate = useNavigate();
  const [showQRScanner, setShowQRScanner] = useState(false);
  const products = getAllProducts();

  const handleProductClick = (productId) => {
    navigate(`/ar/${productId}`);
  };

  const handleShowScanner = () => {
    setShowQRScanner(true);
    // Charger le scanner QR
    navigate('/scan');
  };

  return (
    <div className="catalog-container">
      <header className="catalog-header">
        <div className="header-content">
          <h1>🏪 ARShop</h1>
          <p className="tagline">Visualiseur de Produits en Réalité Augmentée</p>
        </div>
        <button className="qr-button" onClick={handleShowScanner}>
          📱 Scanner QR Code
        </button>
      </header>

      <main className="catalog-main">
        <section className="catalog-section">
          <h2>Produits Disponibles</h2>
          <div className="products-grid">
            {products.map((product) => (
              <div
                key={product.id}
                className={`product-card ${!product.availability.inStock ? 'unavailable' : ''}`}
                onClick={() => handleProductClick(product.id)}
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  {!product.availability.inStock && (
                    <div className="stock-badge">Non disponible</div>
                  )}
                </div>
                <div className="product-card-content">
                  <h3>{product.name}</h3>
                  <p className="price">{product.price}€</p>
                  <p className="description">{product.description.substring(0, 60)}...</p>
                  <button className="view-ar-btn">
                    🔍 Voir en AR
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="catalog-footer">
        <p>✅ Compatible Chrome Android | ✅ Compatible Safari iOS | ✅ HTTPS sécurisé</p>
      </footer>
    </div>
  );
}
