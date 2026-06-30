import React from 'react';
import { useCart } from '../context/CartContext';
import SecondaryButton from './SecondaryButton';
import { wines as localWines } from '../data/wines';

const WineCard = ({ wine }) => {
  const { addToCart } = useCart();

  const handleImageError = (e) => {
    const localMatch = localWines.find(w => w.name.toLowerCase() === wine.name.toLowerCase());
    if (localMatch && e.target.src !== localMatch.image) {
      e.target.src = localMatch.image;
    }
  };

  return (
    <div className="wine-card">
      <div className="wine-image-container p-16">
        <img 
          src={wine.image} 
          alt={wine.name} 
          className="w-full h-full obj-contain"
          onError={handleImageError}
        />
      </div>

      <div className="wine-info">
        <p className="wine-line font-0-75rem upper text-burgundy font-600 ls-05 mb-4">
          {wine.line}
        </p>
        <h3 className="wine-title">
          {wine.name}
        </h3>
        
        <p className="wine-desc">
          <span className="font-600">{wine.variety}</span> • {wine.description}
        </p>

        <div className="wine-footer">
          <span className="wine-price">
            ${wine.price.toLocaleString('es-ES')}
          </span>
          <SecondaryButton 
            onClick={(e) => {
              e.stopPropagation();
              addToCart(wine);
            }}
          >
            Añadir al Carrito
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
};

export default WineCard;
