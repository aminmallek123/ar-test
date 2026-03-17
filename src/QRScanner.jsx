import React, { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useNavigate } from 'react-router-dom';
import './QRScanner.css';

export default function QRScanner() {
  const [scanning, setScanning] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const scannerRef = useRef(null);

  useEffect(() => {
    if (!scanning) return;

    const scanner = new Html5QrcodeScanner(
      'qr-reader',
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        rememberLastUsedCamera: true,
      },
      /* verbose= */ false
    );

    const onScanSuccess = (decodedText) => {
      setScanning(false);
      // Parser le QR code pour extraire l'ID du produit
      // Format attendu: "product:123" ou une URL contenant l'ID
      const productId = decodedText.split(':')[1] || decodedText.split('/').pop();
      scanner.clear();
      navigate(`/ar/${productId}`);
    };

    const onScanError = (error) => {
      // Erreur mineure, on continue
      console.debug('QR scan error:', error);
    };

    scanner.render(onScanSuccess, onScanError);
    scannerRef.current = scanner;

    return () => {
      scanner.clear().catch((err) => console.warn('Scanner cleanup error:', err));
    };
  }, [scanning, navigate]);

  const handleManualEntry = () => {
    const productId = prompt('Entrez l\'ID du produit:');
    if (productId) {
      setScanning(false);
      navigate(`/ar/${productId}`);
    }
  };

  return (
    <div className="qr-scanner-container">
      <div className="qr-scanner-content">
        <h1>🏪 ARShop</h1>
        <p className="subtitle">Visualiseur de Produits en Réalité Augmentée</p>

        <div id="qr-reader"></div>

        {error && <div className="error-message">{error}</div>}

        <div className="scanner-instructions">
          <p>📷 Pointez votre caméra vers un code QR produit</p>
        </div>

        <button className="manual-entry-btn" onClick={handleManualEntry}>
          ⌨️ Entrée Manuelle
        </button>
      </div>
    </div>
  );
}
