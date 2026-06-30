import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import WineCard from '../components/WineCard';
import { wines as localWines } from '../data/wines';
import heroVideo from '../../videos/herovinitos.mp4';
import Footer from '../components/Footer';
import FilterButton from '../components/FilterButton';
import { useLocation } from 'react-router-dom';
import { api } from '../services/api';
import Map from '../components/Map';

const Home = () => {
  const { hash } = useLocation();
  const [winesList, setWinesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLine, setSelectedLine] = useState('Joven Premium');

  const lines = Array.from(new Set(winesList.map(w => w.line)));
  const filteredWines = winesList.filter(wine => wine.line === selectedLine);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        // 1. Obtener productos ya existentes en la API de inmediato
        const apiProdsRes = await api.products.getProducts();
        const apiProds = Array.isArray(apiProdsRes) ? apiProdsRes : (apiProdsRes?.items || []);

        const mapProduct = (prod) => {
          const name = prod.data?.name || prod.data?.nombre || prod.name || prod.nombre || '';
          const line = prod.data?.line || prod.data?.linea || prod.line || prod.linea || 'Sin Línea';
          const description = prod.data?.description || prod.data?.descripcion || prod.description || prod.descripcion || '';
          const variety = prod.data?.variety || prod.data?.variedad || prod.variety || prod.variedad || '';
          const price = Number(prod.data?.price || prod.data?.precio || prod.price || prod.precio || 0);
          const apiImage = prod.data?.image || prod.data?.imagen || prod.image || prod.imagen || '';
          const stock = Number(prod.data?.stock || prod.data?.cantidad || prod.stock || 0);

          let imageResolved = apiImage;
          if (!apiImage || !(apiImage.startsWith('http://') || apiImage.startsWith('https://') || apiImage.startsWith('data:')) || apiImage.includes('algunaimagen.png')) {
            const localMatch = localWines.find(w => w.name.toLowerCase() === name.toLowerCase());
            if (localMatch) {
              imageResolved = localMatch.image;
            }
          }

          return {
            id: prod.id,
            name,
            line,
            description,
            variety,
            price,
            image: imageResolved,
            stock
          };
        };

        const initialWines = apiProds.map(mapProduct);
        setWinesList(initialWines);

        if (initialWines.length > 0) {
          const fetchedLines = Array.from(new Set(initialWines.map(w => w.line)));
          if (fetchedLines.length > 0 && !fetchedLines.includes(selectedLine)) {
            setSelectedLine(fetchedLines[0]);
          }
        }

        // Dejar de mostrar el spinner principal para mostrar el contenido actual
        setLoading(false);

        // 2. Identificar qué vinos locales faltan en la API
        const missingWines = localWines.filter(localWine => {
          return !apiProds.some(apiProd => {
            const name = apiProd.data?.name || apiProd.data?.nombre || apiProd.name || apiProd.nombre || '';
            return name.toLowerCase() === localWine.name.toLowerCase();
          });
        });

        // 3. Semillar los vinos faltantes asincrónicamente en segundo plano
        if (missingWines.length > 0) {
          console.log(`Poblando ${missingWines.length} vinos faltantes en la API de fondo...`);
          
          // Subimos secuencialmente pero sin bloquear el hilo principal ni tirar errores fatales
          for (const wine of missingWines) {
            try {
              const created = await api.products.createProduct({
                name: wine.name,
                line: wine.line,
                description: wine.description,
                variety: wine.variety,
                price: wine.price,
                image: wine.name,
                stock: wine.stock
              });

              if (created) {
                // Al crearse con éxito, lo agregamos al estado dinámicamente
                const mappedCreated = mapProduct(created);
                setWinesList(prev => {
                  // Evitar duplicados por seguridad
                  if (prev.some(p => p.name.toLowerCase() === mappedCreated.name.toLowerCase())) {
                    return prev;
                  }
                  return [...prev, mappedCreated];
                });
              }
            } catch (err) {
              console.warn(`No se pudo semillar el vino ${wine.name} en este intento:`, err);
            }
          }
        }
      } catch (err) {
        console.error('Error al cargar vinos de la API:', err);
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <div className="hero-section">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hero-video"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Sentí el origen, disfrutá el momento.</h1>
          <p className="hero-subtitle">
            Excelencia artesanal y tradición en cada botella. Explore nuestras colecciones exclusivas.
          </p>
        </div>
      </div>


      <div className="container pv-40-ph-24" id="vinos">

        {loading ? (
          <div className="text-center font-serif-custom pv-40" style={{ fontSize: '1.25rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>
            Cargando selección de vinos de la bodega...
          </div>
        ) : (
          <>
            {/* Filtros*/}
            <div className="filter-container">
              {lines.map(line => (
                <FilterButton
                  key={line}
                  line={line}
                  selectedLine={selectedLine}
                  onClick={() => setSelectedLine(line)}
                />
              ))}
            </div>

            <div className="wine-grid">
              {filteredWines.map(wine => (
                <WineCard key={wine.id} wine={wine} />
              ))}
            </div>
          </>
        )}

        {/* Map Section */}
        <div className="map-container" id="mapa" style={{ width: '100%', height: '450px', marginTop: '2rem', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
          <Map />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
