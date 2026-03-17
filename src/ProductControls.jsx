import React from 'react';
import './ProductControls.css';

export default function ProductControls({ onRotate, onZoom, onReset }) {
  return (
    <div className="product-controls">
      <button className="control-btn rotate-btn" onClick={() => onRotate()} title="Rotation automatique">
        🔄 Rotation
      </button>
      <button className="control-btn zoom-btn" onClick={() => onZoom(1.2)} title="Agrandir">
        🔍 +
      </button>
      <button className="control-btn zoom-btn" onClick={() => onZoom(0.8)} title="Réduire">
        🔍 −
      </button>
      <button className="control-btn reset-btn" onClick={onReset} title="Réinitialiser">
        ↺ Reset
      </button>
    </div>
  );
}
