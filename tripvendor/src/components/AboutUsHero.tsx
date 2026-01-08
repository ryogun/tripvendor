
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const AboutUsHero: React.FC = () => {
  const avatars = [
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
  ];

  return (
    <section className="about-us-hero">
      <style>{`
        .about-us-hero {
          padding: 80px 60px;
          background-color: white;
          display: flex;
          align-items: center;
          gap: 60px;
          max-width: 1300px;
          margin: 0 auto;
        }

        .hero-left {
          flex: 1;
        }
        .hero-tag {
          color: #5D5FEF;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 15px;
          display: block;
        }
        .hero-title {
          font-size: 3.8rem;
          font-weight: 900;
          color: #111827;
          line-height: 1.1;
          margin-bottom: 30px;
          letter-spacing: -1px;
        }
        .hero-desc {
          color: #6B7280;
          font-size: 1.1rem;
          line-height: 1.7;
          margin-bottom: 40px;
        }

        .hero-features {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #111827;
          font-weight: 700;
          font-size: 1rem;
        }
        .feature-item svg {
          color: #5D5FEF;
        }

        .hero-right {
          flex: 1;
          position: relative;
          display: flex;
          justify-content: center;
        }
        .circle-img-wrap {
          width: 500px;
          height: 500px;
          border-radius: 50%;
          overflow: hidden;
          border: 15px solid #f8fafc;
          box-shadow: 0 30px 60px rgba(0,0,0,0.05);
        }
        .circle-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .floating-info-box {
          position: absolute;
          top: 40px;
          right: -20px;
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          max-width: 320px;
          z-index: 10;
        }
        .floating-info-box h4 {
          font-size: 1.1rem;
          font-weight: 800;
          margin-bottom: 10px;
          line-height: 1.3;
        }
        .floating-info-box p {
          font-size: 0.85rem;
          color: #6B7280;
          line-height: 1.5;
          margin-bottom: 20px;
        }

        .avatar-group {
          display: flex;
          align-items: center;
        }
        .avatar-group img {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 2px solid white;
          margin-left: -10px;
        }
        .avatar-group img:first-child { margin-left: 0; }
        .more-users {
          background: #FF9F43;
          color: white;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: 800;
          margin-left: -10px;
          border: 2px solid white;
        }

        /* Ticker Bottom Style */
        .ticker-section {
          width: 100vw;
          position: relative;
          left: 50%;
          right: 50%;
          margin-left: -50vw;
          margin-right: -50vw;
          margin-top: 60px;
        }
        .ticker-bar {
          padding: 20px 0;
          white-space: nowrap;
          overflow: hidden;
          display: flex;
          font-weight: 800;
          text-transform: uppercase;
          font-size: 1rem;
        }
        .bar-orange { background: #FF9F43; color: white; }
        .bar-purple { background: #5D5FEF; color: white; margin-top: -1px; }

        @media (max-width: 1024px) {
          .about-us-hero { flex-direction: column; padding: 60px 20px; text-align: center; }
          .hero-features { align-items: center; }
          .circle-img-wrap { width: 320px; height: 320px; }
          .floating-info-box { position: static; margin: 40px auto 0; }
          .hero-title { font-size: 2.5rem; }
        }
      `}</style>

      <div className="hero-left">
        <span className="hero-tag">Why Choose Us</span>
        <h1 className="hero-title">Our Promise Quality, Service, & Memorable Travel</h1>
        <p className="hero-desc">
          Join Hands with Our Trusted Partners to Discover Exclusive Travel Experiences, Unmatched Comfort.
        </p>
        <div className="hero-features">
          <div className="feature-item"><CheckCircle2 size={20} /> Trusted, Local Travel Experts</div>
          <div className="feature-item"><CheckCircle2 size={20} /> Flexible, Hassle-Free Bookings</div>
          <div className="feature-item"><CheckCircle2 size={20} /> Real-Time Itinerary Updates</div>
        </div>
      </div>

      <div className="hero-right">
        <div className="circle-img-wrap">
          <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1000" alt="Traveler" />
        </div>
        
        <div className="floating-info-box">
          <h4>Experience The Difference: Choose Us For Your Next Adventure</h4>
          <p>We offer carefully curated destinations and tours that capture the true essence of location, ensuring you experience.</p>
          <div className="avatar-group">
            {avatars.map((url, i) => (
              <img key={i} src={url} alt="User" />
            ))}
            <div className="more-users">8K+</div>
          </div>
          <p style={{ marginTop: '10px', fontSize: '0.75rem', fontWeight: 600, color: '#111827' }}>
            Creating a successful digital services for innovative start-up and established businesses.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUsHero;
