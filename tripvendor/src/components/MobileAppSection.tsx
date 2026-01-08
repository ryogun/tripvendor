
import React from 'react';
import { Apple, Play } from 'lucide-react';

const MobileAppSection: React.FC = () => {
  return (
    <section className="mobile-app-wrapper">
      <style>{`
        .mobile-app-wrapper {
          padding: 60px 20px;
          background-color: #ffffff;
        }

        .mobile-app-card {
          max-width: 1300px;
          margin: 0 auto;
          background-color: #ff8c32; /* Orange vibrant sesuai gambar */
          border-radius: 40px;
          position: relative;
          overflow: hidden;
          color: white;
          display: flex;
          align-items: center;
          min-height: 550px;
        }

        /* Efek Brush Stroke di Background */
        .mobile-app-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: url('https://www.transparenttextures.com/patterns/p6.png'); /* Pola halus */
          opacity: 0.2;
          pointer-events: none;
        }
        
        /* Simulasi sapuan kuas putih besar di tengah */
        .brush-effect {
          position: absolute;
          width: 80%;
          height: 100%;
          top: 0;
          right: 0;
          background: radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, transparent 70%);
          transform: skewX(-20deg);
          pointer-events: none;
        }

        .app-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          width: 100%;
          padding: 80px;
          position: relative;
          z-index: 2;
        }

        @media (max-width: 1024px) {
          .app-grid {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 60px 30px;
          }
          .app-image-container {
            margin-top: 40px;
          }
          .app-buttons {
            justify-content: center;
          }
        }

        .app-text-content {
          max-width: 600px;
        }

        .app-tag {
          font-weight: 700;
          font-size: 1rem;
          margin-bottom: 20px;
          display: block;
          opacity: 0.95;
        }

        .app-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 30px;
          letter-spacing: -1px;
        }

        .app-description {
          font-size: 1.1rem;
          line-height: 1.8;
          margin-bottom: 40px;
          opacity: 0.9;
        }

        .app-sub-label {
          font-weight: 800;
          font-size: 1rem;
          margin-bottom: 25px;
          display: block;
        }

        .app-buttons {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .store-btn {
          background: white;
          color: #111827;
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 12px 30px;
          border-radius: 12px;
          transition: all 0.3s ease;
          box-shadow: 0 10px 20px rgba(0,0,0,0.05);
        }

        .store-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
        }

        .btn-info {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .btn-top {
          font-size: 0.75rem;
          font-weight: 600;
          color: #6B7280;
          line-height: 1;
        }

        .btn-bottom {
          font-size: 1.1rem;
          font-weight: 800;
          line-height: 1.2;
        }

        .app-image-container {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        /* Gambar tangan memegang HP */
        .hand-phone-img {
          width: 100%;
          max-width: 500px;
          height: auto;
          filter: drop-shadow(0 20px 50px rgba(0,0,0,0.2));
          animation: floatAnimation 4s ease-in-out infinite;
        }

        @keyframes floatAnimation {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
      `}</style>

      <div className="mobile-app-card">
        <div className="brush-effect"></div>
        
        <div className="app-grid">
          <div className="app-text-content">
            <span className="app-tag">Download Mobile App</span>
            <h2 className="app-title">We Are Available On The Store Get Our Mobile Apps</h2>
            <p className="app-description">
              We offer carefully curated destinations and tours that capture the true essence of location, 
              ensuring you experience. Our attraction pass save you more than buying individual 
              tickets for your tour package system.
            </p>
            
            <span className="app-sub-label">Your All-In-One Travel App</span>
            
            <div className="app-buttons">
              <button className="store-btn">
                <Apple size={36} fill="currentColor" />
                <div className="btn-info">
                  <span className="btn-top">Download on the</span>
                  <span className="btn-bottom">Apple Store</span>
                </div>
              </button>
              
              <button className="store-btn">
                <Play size={32} fill="currentColor" />
                <div className="btn-info">
                  <span className="btn-top">Download on the</span>
                  <span className="btn-bottom">Google Play</span>
                </div>
              </button>
            </div>
          </div>

          <div className="app-image-container">
            {/* Menggunakan Unsplash yang menyerupai tangan memegang smartphone dengan UI aplikasi travel */}
            <img 
              src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop" 
              alt="Smartphone App" 
              className="hand-phone-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppSection;
