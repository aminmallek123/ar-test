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
  const modelRef = useRef(null);
  const sceneRef = useRef(null);
  const [autoRotate, setAutoRotate] = useState(false);
  const [arSessionActive, setArSessionActive] = useState(false);

  useEffect(() => {
    // Charger le produit depuis les données
    const loadedProduct = getProduct(productId);
    if (loadedProduct) {
      setProduct(loadedProduct);
    }
    setLoading(false);

    // Delay pour laisser A-Frame initialiser
    const timer = setTimeout(() => {
      loadARScene();
    }, 500);

    return () => clearTimeout(timer);
  }, [productId]);

  const loadARScene = () => {
    // Attendre que A-Frame soit chargé
    if (window.AFRAME && modelRef.current) {
      sceneRef.current = document.querySelector('a-scene');
      
      // Émettre un événement pour indiquer que la scène AR est prête
      if (sceneRef.current) {
        sceneRef.current.addEventListener('loaded', () => {
          setArSessionActive(true);
          console.log('✓ Scène AR initialisée et prête');
        });
      }
      
      // Initialiser les gestes tactiles
      initGestureHandler(modelRef.current);
    }
  };

  const handleRotate = () => {
    setAutoRotate(!autoRotate);
    if (!autoRotate && modelRef.current) {
      startRotation();
    } else if (modelRef.current) {
      // Supprimer l'animation de rotation
      const animations = modelRef.current.querySelectorAll('a-animation');
      animations.forEach((anim) => anim.remove());
    }
  };

  const startRotation = () => {
    if (modelRef.current) {
      const animation = document.createElement('a-animation');
      animation.setAttribute('attribute', 'rotation');
      animation.setAttribute('from', '0 0 0');
      animation.setAttribute('to', '0 360 0');
      animation.setAttribute('dur', '3000');
      animation.setAttribute('repeat', 'indefinite');
      animation.setAttribute('easing', 'linear');
      modelRef.current.appendChild(animation);
    }
  };

  const handleZoom = (scale) => {
    if (modelRef.current) {
      const currentScale = modelRef.current.getAttribute('scale');
      if (currentScale) {
        const [x, y, z] = currentScale.split(' ').map(Number);
        const newScale = `${x * scale} ${y * scale} ${z * scale}`;
        modelRef.current.setAttribute('scale', newScale);
      }
    }
  };

  const handleReset = () => {
    if (modelRef.current) {
      resetModel(modelRef.current);
      // Supprimer les animations de rotation
      const animations = modelRef.current.querySelectorAll('a-animation');
      animations.forEach((anim) => anim.remove());
      setAutoRotate(false);
    }
  };

  const handleModelLoad = (event) => {
    console.log('✓ Modèle 3D chargé avec succès:', product?.name);
    console.log('URL du modèle:', modelUrl);
  };

  const handleModelError = (event) => {
    console.error('✗ Erreur lors du chargement du modèle 3D');
    console.error('URL tentée:', modelUrl);
    console.error('Erreur:', event);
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
      {/* Container pour la scène AR */}
      <div className="ar-viewport">
        <a-scene
          ref={sceneRef}
          embedded
          arjs="sourceType: webcam; debugUIEnabled: false; detectionMode: mono; maxDetectionRate: 30; canvasWidth: 1280; canvasHeight: 960; warmupTolerance: 5;"
          renderer="antialias: true; alpha: true; precision: mediump; pixelRatio: 1; preserveDrawingBuffer: true; logarithmicDepthBuffer: true;"
          vr-mode-ui="enabled: false"
          id="ar-scene"
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0
          }}
        >
          {/* Caméra positionnée correctement */}
          <a-entity camera position="0 0 0" look-controls></a-entity>

          {/* Lumière ambiante pour ne pas avoir d'ombres trop dures */}
          <a-light type="ambient" color="#ffffff" intensity="1"></a-light>
          
          {/* Lumière directionnelle depuis le haut */}
          <a-light 
            type="directional" 
            color="#ffffff" 
            intensity="0.7" 
            position="10 10 10"
          ></a-light>

          {/* Plan au sol (invisible mais servant de référence) */}
          <a-plane
            position="0 0 0"
            rotation="-90 0 0"
            width="10"
            height="10"
            material="transparent: true; opacity: 0"
            id="ground"
          ></a-plane>

          {/* Le modèle 3D directement dans la scène */}
          <a-entity
            ref={modelRef}
            gltf-model={modelUrl}
            scale="1 1 1"
            position="0 0 -1.5"
            rotation="0 0 0"
            class="interactive-model"
            onload={handleModelLoad}
            onerror={handleModelError}
          ></a-entity>
        </a-scene>
      </div>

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
        <p>🎯 Orientez votre appareil | 👆 Touchez pour interagir</p>
      </div>
      
      {/* Tip message */}
      <div className="marker-info">
        <p>💡 Point the camera forward to see the 3D object on the table</p>
      </div>
    </div>
  );
}
