
import React from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "William Smith",
      location: "from New York, USA",
      text: '"Our Family Trip Was Amazing From Start To Finish! The Itinerary Was Perfect, The Guides Were Knowledgeable, And The Service Was Excellent. I Can\'t Wait To Book Our Next Adventure!"',
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Smith Thomas",
      location: "from New York, USA",
      text: '"Our Family Trip Was Amazing From Start To Finish! The Itinerary Was Perfect, The Guides Were Knowledgeable, And The Service Was Excellent. I Can\'t Wait To Book Our Next Adventure!"',
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    }
  ];

  return (
    <section className="testimonials-section">
      <style>{`
        .testimonials-section {
          padding: 80px 60px;
          background: #fff;
          text-align: center;
          position: relative;
        }

        .testimonial-header {
          margin-bottom: 50px;
        }
        .testimonial-tag {
          color: #5D5FEF;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 10px;
          display: block;
        }
        .testimonial-title {
          font-size: 3rem;
          font-weight: 900;
          color: #111827;
        }

        .testimonials-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 30px;
        }

        @media (max-width: 900px) {
          .testimonials-container {
            grid-template-columns: 1fr;
          }
          .testimonials-section { padding: 60px 20px; }
          .testimonial-title { font-size: 2.2rem; }
        }

        .testimonial-card {
          background: white;
          border: 1px solid #f0f0f0;
          border-radius: 30px;
          padding: 40px;
          text-align: left;
          position: relative;
          transition: transform 0.3s ease;
        }
        .testimonial-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.03);
        }

        .stars-row {
          display: flex;
          gap: 4px;
          margin-bottom: 20px;
        }
        .star-icon {
          color: #FF9F43;
          fill: #FF9F43;
        }

        .testimonial-text {
          font-size: 1.15rem;
          font-weight: 700;
          color: #111827;
          line-height: 1.5;
          margin-bottom: 30px;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        .user-img {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
        }
        .user-details h4 {
          font-weight: 800;
          font-size: 1rem;
          margin: 0;
          color: #111827;
        }
        .user-details span {
          color: #6B7280;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .quote-icon {
          position: absolute;
          bottom: 40px;
          right: 40px;
          color: #5D5FEF;
          opacity: 0.5;
        }

        /* Navigation Arrows */
        .nav-arrows {
          position: absolute;
          width: 100%;
          top: 50%;
          left: 0;
          transform: translateY(-50%);
          display: flex;
          justify-content: space-between;
          padding: 0 20px;
          pointer-events: none;
          z-index: 10;
        }

        .nav-btn {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          pointer-events: auto;
          transition: all 0.2s;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        .nav-btn.left {
          background: white;
          color: #111827;
          margin-left: -25px;
        }
        .nav-btn.right {
          background: #5D5FEF;
          color: white;
          margin-right: -25px;
        }
        .nav-btn:hover {
          transform: scale(1.1);
        }
      `}</style>

      <div className="testimonial-header">
        <span className="testimonial-tag">Our Testimonial</span>
        <h2 className="testimonial-title">Our Traveler Testimonial</h2>
      </div>

      <div className="testimonials-container">
        {/* Navigation Buttons Overlapping Cards */}
        <div className="nav-arrows">
          <div className="nav-btn left">
            <ChevronLeft size={24} />
          </div>
          <div className="nav-btn right">
            <ChevronRight size={24} />
          </div>
        </div>

        {testimonials.map((t) => (
          <div key={t.id} className="testimonial-card">
            <div className="stars-row">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={18} className="star-icon" />
              ))}
            </div>

            <p className="testimonial-text">{t.text}</p>

            <div className="user-info">
              <img src={t.image} alt={t.name} className="user-img" />
              <div className="user-details">
                <h4>{t.name}</h4>
                <span>{t.location}</span>
              </div>
            </div>

            <Quote className="quote-icon" size={32} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
