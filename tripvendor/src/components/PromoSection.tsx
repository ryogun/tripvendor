
import React from 'react';
import { Play, MoveRight } from 'lucide-react';

const PromoSection: React.FC = () => {
  const promos = [
    {
      title: "Save & Explore Global Destinations!",
      discount: "65%",
      color: "#f3703d",
      bgGradient: "linear-gradient(135deg, #f3703d 0%, #ff8e62 100%)"
    },
    {
      title: "Plan Ahead & Save Big On Vacation",
      discount: "25%",
      color: "#5d5fef",
      bgGradient: "linear-gradient(135deg, #5d5fef 0%, #7c7df2 100%)"
    },
    {
      title: "Book Now And Enjoy Amazing Savings!",
      discount: "39%",
      color: "#9047f0",
      bgGradient: "linear-gradient(135deg, #9047f0 0%, #ab75f5 100%)"
    }
  ];

  return (
    <section className="promo-section-container">
      <style>{`
        .promo-section-container {
          width: 100%;
          position: relative;
          padding-bottom: 80px;
          background: #fff;
        }

        /* Banner Image Section */
        .video-banner {
          position: relative;
          width: 100%;
          height: 550px;
          overflow: hidden;
        }
        .video-banner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .play-btn {
          width: 90px;
          height: 90px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          color: #5d5fef;
        }
        .play-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 15px 40px rgba(0,0,0,0.3);
        }

        /* Promo Cards Section */
        .promo-cards-grid {
          max-width: 1200px;
          margin: -100px auto 0; /* Overlap with banner */
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
          padding: 0 20px;
          position: relative;
          z-index: 10;
        }

        @media (max-width: 900px) {
          .promo-cards-grid {
            grid-template-columns: 1fr;
            margin-top: 40px;
          }
          .video-banner { height: 400px; }
        }

        .promo-card {
          position: relative;
          border-radius: 20px;
          padding: 40px 30px;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 280px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          transition: transform 0.3s ease;
        }
        .promo-card:hover {
          transform: translateY(-10px);
        }

        /* Decorative background patterns on card */
        .card-pattern {
          position: absolute;
          bottom: -20px;
          right: -20px;
          opacity: 0.2;
          width: 150px;
          height: 150px;
          pointer-events: none;
        }

        .promo-title {
          font-size: 1.6rem;
          font-weight: 800;
          line-height: 1.3;
          max-width: 220px;
          margin-bottom: 30px;
        }

        .btn-promo-book {
          background: white;
          width: fit-content;
          padding: 8px 10px 8px 24px;
          border-radius: 99px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          font-size: 0.9rem;
          transition: background 0.2s;
        }
        .btn-promo-book span { transition: color 0.2s; }
        
        .promo-arrow-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        /* Discount Badge (The Seal) */
        .discount-badge {
          position: absolute;
          top: 30px;
          right: 30px;
          background: white;
          width: 75px;
          height: 75px;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #111827;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          /* Starburst effect simulation */
          border: 2px dashed #eee;
        }
        .discount-badge .up-to {
          font-size: 0.6rem;
          font-weight: 700;
          text-transform: uppercase;
          line-height: 1;
        }
        .discount-badge .percent {
          font-size: 1.4rem;
          font-weight: 900;
          line-height: 1;
        }
        .discount-badge .off {
          font-size: 0.6rem;
          font-weight: 700;
          text-transform: uppercase;
          line-height: 1;
        }
      `}</style>

      {/* Main Video/Image Banner */}
      <div className="video-banner">
        <img 
          src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1920&auto=format&fit=crop" 
          alt="Traveler exploring" 
        />
        <div className="video-overlay">
          <button className="play-btn">
            <Play size={40} fill="currentColor" />
          </button>
        </div>
      </div>

      {/* Overlapping Promo Cards */}
      <div className="promo-cards-grid">
        {promos.map((promo, idx) => (
          <div 
            key={idx} 
            className="promo-card" 
            style={{ background: promo.bgGradient }}
          >
            {/* Background pattern decoration */}
            <svg className="card-pattern" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="white" d="M45.7,-78.3C58.3,-71.4,67.1,-57.8,74.7,-43.6C82.3,-29.3,88.7,-14.7,87.9,-0.5C87,13.7,78.9,27.4,70.5,40.4C62.1,53.4,53.4,65.8,41.4,73.5C29.4,81.3,14.7,84.4,-0.6,85.4C-15.9,86.5,-31.8,85.5,-45.1,78.9C-58.4,72.4,-69.1,60.2,-76.3,46.5C-83.6,32.8,-87.3,17.4,-86.6,2.2C-85.8,-13,-80.6,-28,-71.9,-40.8C-63.1,-53.6,-50.8,-64.1,-37.4,-70.6C-24,-77.1,-12,-79.6,2.3,-83.5C16.6,-87.4,33.1,-85.2,45.7,-78.3Z" transform="translate(100 100)" />
            </svg>

            <div className="discount-badge">
              <span className="up-to">Up To</span>
              <span className="percent">{promo.discount}</span>
              <span className="off">Off</span>
            </div>

            <h3 className="promo-title">{promo.title}</h3>

            <button className="btn-promo-book">
              <span style={{ color: promo.color }}>Book Now</span>
              <div className="promo-arrow-icon" style={{ background: promo.color }}>
                <MoveRight size={18} />
              </div>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PromoSection;
