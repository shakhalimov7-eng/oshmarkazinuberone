import React, { useState } from 'react';
import { X } from 'lucide-react';
import './Gallery.css';

const images = [
  "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1590846406792-0adc7f928f1d?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1627366423405-1a84c3c33fd9?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1582103444081-b586c2e361fa?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=1000&auto=format&fit=crop"
];

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  const openLightbox = (img) => {
    setSelectedImg(img);
    document.body.style.overflow = 'hidden'; // prevent scrolling
  };

  const closeLightbox = () => {
    setSelectedImg(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="gallery-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Galereya</h1>
          <p className="page-subtitle">Bizning muhit va taomlar suratda</p>
        </div>
      </div>

      <div className="container section">
        <div className="gallery-grid">
          {images.map((img, index) => (
            <div 
              key={index} 
              className="gallery-item"
              onClick={() => openLightbox(img)}
            >
              <img src={img} alt={`Gallery ${index + 1}`} loading="lazy" />
              <div className="gallery-overlay">
                <span>Kattalashtirish</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox effect */}
      {selectedImg && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <X size={32} />
          </button>
          <img 
            src={selectedImg} 
            alt="Enlarged" 
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;
