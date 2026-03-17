import React from 'react';
import './ProductInfo.css';

export default function ProductInfo({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="product-info-overlay">
      <div className="product-info-card">
        <button className="close-btn" onClick={onClose}>✕</button>

        <div className="product-header">
          <h2>{product.name}</h2>
          <div className="price-tag">{product.price}€</div>
        </div>

        <div className="product-details">
          <div className="detail-section">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          {product.specifications && (
            <div className="detail-section">
              <h3>Spécifications</h3>
              <ul>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <li key={key}>
                    <strong>{key}:</strong> {value}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.availability && (
            <div className="detail-section">
              <h3>Disponibilité</h3>
              <p className={`availability ${product.availability.inStock ? 'in-stock' : 'out-of-stock'}`}>
                {product.availability.inStock ? '✓ En stock' : '✗ Non disponible'}
              </p>
              {product.availability.quantity !== undefined && (
                <p className="quantity">Quantité: {product.availability.quantity}</p>
              )}
            </div>
          )}
        </div>

        <button className="add-to-cart-btn">🛒 Ajouter au panier</button>
      </div>
    </div>
  );
}
