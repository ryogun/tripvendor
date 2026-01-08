
import React from 'react';
import { Shield, Bike, User, Dumbbell, Mountain, Wifi, MoveRight } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section className="about-section">
      <style>{`
        .about-section {
          padding: 100px 60px;
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        @media (max-width: 1024px) {
          .about-section {
            grid-template-columns: 1fr;
            padding: 60px 20px;
            gap: 40px;
          }
        }

        /* Sisi Kiri: Gambar & Floating Cards */
        .about-left {
          position: relative;
          display: flex;
          justify-content: center;
        }
        .main-image {
          width: 100%;
          max-width: 500px;
          height: 600px;
          object-fit: cover;
          border-radius: 24px;
        }
        
        .floating-card {
          position: absolute;
          background: white;
          padding: 20px 25px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 15px;
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
          width: 240px;
          border: 1px solid #f3f4f6;
        }
        .card-top {
          top: 50%;
          right: -40px;
          transform: translateY(-50%);
        }
        .card-bottom {
          bottom: 40px;
          right: -20px;
        }
        @media (max-width: 1200px) {
          .floating-card { position: static; margin-top: 20px; width: 100%; }
          .about-left { flex-direction: column; }
        }

        .icon-circle {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f3f4f6;
          color: #5D5FEF;
        }
        .floating-card span {
          font-weight: 800;
          color: #111827;
          font-size: 0.95rem;
        }

        /* Sisi Kanan: Konten & Fitur */
        .about-right {
          display: flex;
          flex-direction: column;
        }
        .about-tag {
          color: #5D5FEF;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 15px;
        }
        .about-title {
          font-size: 3rem;
          font-weight: 900;
          color: #111827;
          line-height: 1.1;
          margin-bottom: 25px;
        }
        .about-desc {
          color: #6b7280;
          line-height: 1.7;
          margin-bottom: 40px;
          font-size: 1.05rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 40px;
        }
        @media (max-width: 640px) {
          .features-grid { grid-template-columns: 1fr; }
        }

        .feature-card {
          background: white;
          border: 1px solid #f3f4f6;
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 15px;
          transition: all 0.3s ease;
        }
        .feature-card:hover {
          border-color: #5D5FEF;
          box-shadow: 0 10px 20px rgba(93, 95, 239, 0.05);
        }
        .feature-icon {
          color: #5D5FEF;
        }
        .feature-name {
          font-weight: 800;
          color: #111827;
          font-size: 1rem;
        }

        .btn-about {
          background-color: #5D5FEF;
          color: white;
          padding: 10px 10px 10px 30px;
          border-radius: 99px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 15px;
          width: fit-content;
          transition: transform 0.2s;
        }
        .btn-about:hover { transform: translateY(-3px); }
        .btn-circle-small {
          background: white;
          color: #5D5FEF;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      <div className="about-left">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop" 
          alt="Our Journey" 
          className="main-image"
        />
        <div className="floating-card card-top">
          <div className="icon-circle"><Shield size={24} /></div>
          <span>Special Security</span>
        </div>
        <div className="floating-card card-bottom">
          <div className="icon-circle"><Bike size={24} /></div>
          <span>Road Cycling</span>
        </div>
      </div>

      <div className="about-right">
        <span className="about-tag">About TripVendor Agency</span>
        <h2 className="about-title">Our Journey Memorable Adventures Worldwide</h2>
        <p className="about-desc">
          We offer carefully curated destinations and tours that capture the true essence of 
          location, ensuring you experience. Our attraction pass save you more than buying 
          individual tickets for your tour package system.
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <User className="feature-icon" size={28} />
            <span className="feature-name">Special Guiding</span>
          </div>
          <div className="feature-card">
            <Dumbbell className="feature-icon" size={28} />
            <span className="feature-name">Gym Center</span>
          </div>
          <div className="feature-card">
            <Mountain className="feature-icon" size={28} />
            <span className="feature-name">Mountain Hiking</span>
          </div>
          <div className="feature-card">
            <Wifi className="feature-icon" size={28} />
            <span className="feature-name">Use Free Wifi</span>
          </div>
        </div>

        <button className="btn-about">
          More About TripVendor
          <div className="btn-circle-small"><MoveRight size={20} /></div>
        </button>
      </div>
    </section>
  );
};

export default AboutSection;
