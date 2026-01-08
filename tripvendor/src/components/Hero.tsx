
import React from 'react';
import { MoveRight } from 'lucide-react';
import BookingCard from './BookingCard.tsx';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 120px 60px 80px; /* Extra top padding for fixed navbar */
          overflow: hidden;
          background: #000; /* Base color behind image */
        }

        .hero-bg-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }

        .hero-bg-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 1; /* Full opacity image as requested */
        }

        /* Subtle top gradient only to improve navbar readability at top */
        .hero-bg-container::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 200px;
          background: linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 100%);
          z-index: 1;
        }

        .hero-container {
          max-width: 1300px;
          margin: 0 auto;
          width: 100%;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: center;
          gap: 60px;
          position: relative;
          z-index: 2;
        }

        .hero-content {
          text-align: left;
          animation: slideInLeft 0.8s ease-out;
          color: white; /* Text contrast on full image */
        }

        .hero-content h1 {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 25px;
          color: white;
          letter-spacing: -2px;
          text-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }

        .hero-content p {
          font-size: 1.25rem;
          line-height: 1.7;
          margin-bottom: 50px;
          max-width: 600px;
          color: rgba(255,255,255,0.9);
          text-shadow: 0 2px 5px rgba(0,0,0,0.3);
        }

        .hero-btns {
          display: flex;
          gap: 20px;
          justify-content: flex-start;
          margin-top: auto;
        }

        .hero-btn {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 10px 10px 10px 28px;
          border-radius: 99px;
          font-weight: 800;
          color: white;
          transition: all 0.3s;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .hero-btn:hover { 
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.3);
        }
        
        .hero-btn.purple { background-color: #5D5FEF; }
        .hero-btn.orange { background-color: #FF6B35; }
        
        .btn-circle {
          background: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .purple .btn-circle { color: #5D5FEF; }
        .orange .btn-circle { color: #FF6B35; }

        .card-wrapper {
          display: flex;
          justify-content: flex-end;
          animation: slideInRight 0.8s ease-out;
        }

        @media (max-width: 1024px) {
          .hero-container { grid-template-columns: 1fr; text-align: center; }
          .hero-content { text-align: center; }
          .hero-content p { margin: 0 auto 40px; }
          .hero-btns { justify-content: center; }
          .card-wrapper { justify-content: center; }
          .hero { padding: 100px 20px 60px; }
        }

        @media (max-width: 640px) {
          .hero-btns { flex-direction: column; align-items: center; }
          .hero-btn { width: 100%; max-width: 280px; }
          .hero-content h1 { font-size: 2.8rem; }
        }
      `}</style>
      
      <div className="hero-bg-container">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070" 
          alt="Travel Background" 
          className="hero-bg-image"
        />
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <h1>Travel In Your <br /> Favorite Destination</h1>
          <p>
            Join millions of travelers who use TripVendor to find the perfect adventure. 
            From hidden local gems to world-class destinations, your journey starts here.
          </p>
          <div className="hero-btns">
            <button className="hero-btn purple">
              Check Availity
              <div className="btn-circle"><MoveRight size={22} strokeWidth={3} /></div>
            </button>
            <button className="hero-btn orange">
              Our Location
              <div className="btn-circle"><MoveRight size={22} strokeWidth={3} /></div>
            </button>
          </div>
        </div>
        
        <div className="card-wrapper">
          <BookingCard />
        </div>
      </div>
    </section>
  );
};

export default Hero;
