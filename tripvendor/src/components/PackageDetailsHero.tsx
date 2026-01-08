
import React from 'react';
import { Plane } from 'lucide-react';

const PackageDetailsHero: React.FC = () => {
  return (
    <div className="package-details-hero">
      <style>{`
        .package-details-hero {
          position: relative;
          height: 450px;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 60px;
          background-image: url('https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          color: white;
        }
        .package-details-hero::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 1;
        }
        .hero-content-wrap {
          position: relative;
          z-index: 2;
        }
        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 1.1rem;
          margin-bottom: 15px;
        }
        .breadcrumb .home-label {
          color: #FF6B35;
        }
        .hero-title {
          font-size: 4.5rem;
          font-weight: 900;
          margin: 0;
          letter-spacing: -2px;
        }
        .decor-plane {
          position: absolute;
          right: 15%;
          top: 50%;
          transform: translateY(-50%);
          opacity: 0.3;
          z-index: 2;
          animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(-50%) translateX(0); }
          50% { transform: translateY(-60%) translateX(20px); }
        }
        @media (max-width: 768px) {
          .hero-title { font-size: 3rem; }
          .package-details-hero { padding: 0 20px; text-align: center; justify-content: center; }
          .breadcrumb { justify-content: center; }
          .decor-plane { display: none; }
        }
      `}</style>
      <div className="hero-content-wrap">
        <div className="breadcrumb">
          <span className="home-label">Home</span>
          <span>/</span>
          <span>Package Details</span>
        </div>
        <h1 className="hero-title">Package Details</h1>
      </div>
      <div className="decor-plane">
        <Plane size={180} strokeWidth={1} />
      </div>
    </div>
  );
};

export default PackageDetailsHero;
