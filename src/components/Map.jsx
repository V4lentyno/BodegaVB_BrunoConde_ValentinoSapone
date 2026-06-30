import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const Map = () => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (mapInstanceRef.current) return;

    // Ubicación de BodegaVB: -34.715247, -56.168007
    const centerCoords = [-34.715247, -56.168007];
    
    // Inicializar mapa
    const map = L.map(mapContainerRef.current).setView(centerCoords, 14);
    mapInstanceRef.current = map;

    // Añadir capa de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    // Marcador personalizado adaptado a la estética de la bodega
    const customIcon = L.divIcon({
      className: 'custom-map-marker',
      html: `
        <div style="
          background-color: #8B1C31; 
          width: 32px; 
          height: 32px; 
          border-radius: 50%; 
          border: 3px solid #D4AF37; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          box-shadow: 0 4px 10px rgba(0,0,0,0.5);
        ">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#D4AF37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: block;">
            <path d="M17 3v5c0 2.8-2.2 5-5 5s-5-2.2-5-5V3h10z" />
            <path d="M12 13v7" />
            <path d="M9 20h6" />
          </svg>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -16]
    });

    // Agregar marcador y popup interactivo
    L.marker(centerCoords, { icon: customIcon })
      .addTo(map)
      .bindPopup(`
        <div style="font-family: 'Inter', sans-serif; color: #111; padding: 6px; line-height: 1.4; min-width: 200px;">
          <h4 style="margin: 0 0 6px 0; color: #8B1C31; font-weight: 700; font-size: 1.05rem; border-bottom: 1px solid rgba(139, 28, 49, 0.15); padding-bottom: 4px;">BodegaVB</h4>
          <p style="margin: 0 0 6px 0; font-size: 0.8rem; font-weight: 600; color: #666; display: flex; align-items: center; gap: 4px;">
            📍 Ruta 32 Km 23, Canelones, Uruguay
          </p>
          <p style="margin: 0; font-size: 0.75rem; color: #555; line-height: 1.3;">
            Nuestra sede principal, rodeada de hermosos viñedos y cavas centenarias para degustar nuestros vinos finos.
          </p>
        </div>
      `)
      .openPopup();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div 
      ref={mapContainerRef} 
      style={{ width: '100%', height: '100%', zIndex: 1 }}
    />
  );
};

export default Map;
