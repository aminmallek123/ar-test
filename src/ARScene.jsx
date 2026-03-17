import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ARScene.css';
import ProductInfo from './ProductInfo';
import ProductControls from './ProductControls';
import LoadingScreen from './LoadingScreen';
import { getProduct } from './productData';
import { initGestureHandler, resetModel } from './gestureHandler';

export default function ARScene() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showInfo, setShowInfo] = useState(false);
  const [arReady, setArReady] = useState(false);
  const modelRef = useRef(null);
  const sceneRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    // Charger le produit depuis les données
    const loadedProduct = getProduct(productId);
    if (loadedProduct) {
      setProduct(loadedProduct);
    }
    setLoading(false);

    // Initialiser AR.js après le chargement
    const timer = setTimeout(() => {
      initializeAR();
    }, 800);

    return () => clearTimeout(timer);
  }, [productId]);

  const initializeAR = () => {
    if (window.AFRAME && sceneRef.current) {
      console.log('✓ AR.js est prêt');
      setArReady(true);
      
      // Optimiser le canvas pour les opérations de lecture fréquentes
      const canvas = sceneRef.current.querySelector('canvas');
      if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
      }
      
      // Initialiser les gestes tactiles
      if (modelRef.current) {
        initGestureHandler(modelRef.current);
      }
    }
  };

  const handleRotate = () => {
    if (modelRef.current) {
      const currentRotation = modelRef.current.getAttribute('rotation');
      const newRotation = {
        x: currentRotation.x,
        y: (currentRotation.y + 45) % 360,
        z: currentRotation.z
      };
      modelRef.current.setAttribute('rotation', newRotation);
    }
  };

  const handleZoom = (scale) => {
    if (modelRef.current) {
      const currentScale = modelRef.current.getAttribute('scale');
      const newScale = {
        x: Math.max(0.1, Math.min(3, currentScale.x * scale)),
        y: Math.max(0.1, Math.min(3, currentScale.y * scale)),
        z: Math.max(0.1, Math.min(3, currentScale.z * scale))
      };
      modelRef.current.setAttribute('scale', newScale);
    }
  };

  const handleReset = () => {
    if (modelRef.current) {
      modelRef.current.setAttribute('scale', { x: 1, y: 1, z: 1 });
      modelRef.current.setAttribute('rotation', { x: 0, y: 0, z: 0 });
      modelRef.current.setAttribute('position', { x: 0, y: 0, z: 0 });
    }
  };

  const handleBackClick = () => {
    navigate('/');
  };

  if (loading) {
    return <LoadingScreen message="Initialisation de la scène AR..." />;
  }

  if (!product) {
    return (
      <div className="ar-scene-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ color: 'white', textAlign: 'center', background: 'rgba(0,0,0,0.7)', padding: '30px', borderRadius: '10px' }}>
          <h2>❌ Produit non trouvé</h2>
          <p>ID: {productId}</p>
          <button 
            onClick={() => navigate('/')} 
            style={{ 
              padding: '12px 25px', 
              marginTop: '20px', 
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            ← Retour au catalogue
          </button>
        </div>
      </div>
    );
  }

  const modelUrl = product?.modelUrl || '/3d/object_0.glb';

  return (
    <div className="ar-scene-container">
      {/* Scène AR avec détection de code-barres/QR */}
      <a-scene
        ref={sceneRef}
        embedded
        arjs="sourceType: webcam; debugUIEnabled: false; detectionMode: mono;"
        renderer="antialias: true; alpha: true; precision: mediump; logarithmicDepthBuffer: true; powerPreference: high-performance;"
        vr-mode-ui="enabled: false"
        id="ar-scene"
      >
        {/* Marqueur basé sur code-barres (QR code) */}
        <a-marker
          ref={markerRef}
          type="barcode"
          value={productId}
          emitevents="true"
          cursor="fuse: true; fuseTimeout: 500"
        >
          {/* Lumière locale au marqueur */}
          <a-light type="ambient" color="#ffffff" intensity="1"></a-light>
          <a-light type="directional" color="#ffffff" intensity="0.8" position="5 10 5"></a-light>

          {/* Modèle 3D placé sur le marqueur */}
          <a-entity
            ref={modelRef}
            gltf-model={modelUrl}
            scale="1 1 1"
            position="0 0 0"
            rotation="0 0 0"
            shadow="cast: true; receive: true"
            class="interactive-product"
          ></a-entity>
        </a-marker>

        {/* Caméra AR */}
        <a-entity camera></a-entity>
      </a-scene>

      {/* Header */}
      <div className="ar-header">
        <button className="back-btn" onClick={handleBackClick}>
          ← Retour
        </button>
        {product && (
          <h2 className="product-name">{product.name}</h2>
        )}
        <button className="info-btn" onClick={() => setShowInfo(true)}>
          ℹ️ Infos
        </button>
      </div>

      {/* Contrôles */}
      <ProductControls
        onRotate={handleRotate}
        onZoom={handleZoom}
        onReset={handleReset}
      />

      {/* Info Produit */}
      {showInfo && (
        <ProductInfo product={product} onClose={() => setShowInfo(false)} />
      )}

      {/* Instructions */}
      <div className="ar-instructions">
        <p>📱 Pointez vers le marqueur QR | 👆 Touchez pour interagir</p>
      </div>

      {/* Status AR */}
      {!arReady && (
        <div className="ar-status">
          <p>⏳ Initialisation en cours...</p>
        </div>
      )}
    </div>
  );
}
