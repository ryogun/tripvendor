
import React from 'react';

const PartnerLogos: React.FC = () => {
  const logos = [
    { name: "Adventure", url: "https://images.unsplash.com/photo-1563906417323-b0c217d6396b?w=200&h=100&fit=crop&q=60" },
    { name: "Camping", url: "https://images.unsplash.com/photo-1549813067-12a0209569aa?w=200&h=100&fit=crop&q=60" },
    { name: "Forest", url: "https://images.unsplash.com/photo-1603512396186-069179d66164?w=200&h=100&fit=crop&q=60" },
    { name: "World", url: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=200&h=100&fit=crop&q=60" },
    { name: "Wild", url: "https://images.unsplash.com/photo-1533042127507-9e32a6907471?w=200&h=100&fit=crop&q=60" },
    { name: "Nature", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=100&fit=crop&q=60" }
  ];

  return (
    <div className="partner-logos">
      <style>{`
        .partner-logos {
          background-color: #fdf6ef;
          padding: 60px 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }
        
        .partner-logos::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: url('https://www.transparenttextures.com/patterns/handmade-paper.png');
          opacity: 0.3;
          pointer-events: none;
        }

        .logos-container {
          max-width: 1200px;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 30px;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 768px) {
          .logos-container { justify-content: center; gap: 40px; }
        }

        .logo-item {
          width: 120px;
          height: 60px;
          object-fit: contain;
          opacity: 0.5;
          filter: grayscale(100%);
          transition: all 0.3s ease;
        }
        .logo-item:hover {
          opacity: 1;
          filter: grayscale(0%);
          transform: scale(1.1);
        }
      `}</style>
      
      <div className="logos-container">
        {logos.map((logo, idx) => (
          <img key={idx} src={logo.url} alt={logo.name} className="logo-item" />
        ))}
      </div>
    </div>
  );
};

export default PartnerLogos;
