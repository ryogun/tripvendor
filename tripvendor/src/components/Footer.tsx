
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, Search, ChevronDown, Apple, Play } from 'lucide-react';

interface FooterProps {
  onPlansClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onPlansClick }) => {
  const galleryImages = [
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1530789253588-583c8d98928c?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=150&h=150&fit=crop"
  ];

  return (
    <footer className="footer-v2">
      <style>{`
        .footer-v2 {
          background-color: #f7f8ff;
          color: #111827;
          padding: 80px 20px 40px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .footer-container {
          max-width: 1300px;
          margin: 0 auto;
        }

        /* Top Newsletter Bar */
        .newsletter-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: transparent;
          margin-bottom: 80px;
          flex-wrap: wrap;
          gap: 30px;
        }

        .newsletter-title {
          font-size: 2.8rem;
          font-weight: 900;
          color: #111827;
          max-width: 500px;
          line-height: 1.1;
        }

        .newsletter-form {
          background: white;
          padding: 8px 8px 8px 30px;
          border-radius: 99px;
          display: flex;
          align-items: center;
          width: 100%;
          max-width: 550px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }

        .newsletter-form input {
          flex: 1;
          border: none;
          outline: none;
          padding: 10px 0;
          font-size: 1rem;
          color: #6B7280;
          background: transparent;
        }

        .btn-subscribe-v2 {
          background: #5D5FEF;
          color: white;
          padding: 14px 35px;
          border-radius: 99px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.3s;
        }

        .btn-subscribe-v2:hover {
          background: #4a4cd9;
          transform: translateY(-2px);
        }

        /* Middle Grid */
        .footer-main-grid {
          display: grid;
          grid-template-columns: 1.5fr 0.8fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 60px;
        }

        @media (max-width: 1024px) {
          .footer-main-grid { grid-template-columns: 1fr 1fr; }
          .newsletter-bar { flex-direction: column; text-align: center; }
        }

        @media (max-width: 640px) {
          .footer-main-grid { grid-template-columns: 1fr; }
          .newsletter-title { font-size: 2rem; }
        }

        .footer-v2-col h3 {
          font-size: 1.2rem;
          font-weight: 800;
          margin-bottom: 30px;
          color: #111827;
        }

        .footer-v2-logo {
          font-size: 2.2rem;
          font-weight: 900;
          margin-bottom: 30px;
          display: block;
          color: #111827;
        }
        .footer-v2-logo span { color: #FF6B35; }

        /* Contact Items */
        .contact-row {
          display: flex;
          gap: 30px;
          margin-bottom: 35px;
        }
        
        .contact-item-v2 {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .contact-circle {
          width: 54px;
          height: 54px;
          background: #FF6B35;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .contact-text-v2 {
          display: flex;
          flex-direction: column;
        }
        .contact-label {
          font-size: 0.75rem;
          color: #9CA3AF;
          font-weight: 600;
        }
        .contact-value {
          font-size: 0.95rem;
          font-weight: 800;
          color: #111827;
        }

        .app-promo-label {
          font-weight: 700;
          font-size: 0.85rem;
          color: #111827;
          margin-bottom: 20px;
          display: block;
        }

        .app-btn-group {
          display: flex;
          gap: 15px;
          margin-bottom: 30px;
        }

        .store-pill {
          background: white;
          border: 1px solid #E5E7EB;
          padding: 8px 15px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 150px;
          transition: all 0.2s;
        }
        .store-pill:hover { border-color: #5D5FEF; }
        
        .store-pill-text {
          display: flex;
          flex-direction: column;
          text-align: left;
        }
        .store-top { font-size: 0.65rem; color: #9CA3AF; }
        .store-bottom { font-size: 0.85rem; font-weight: 800; }

        .social-v2 {
          display: flex;
          gap: 20px;
        }
        .social-v2 a {
          color: #111827;
          transition: color 0.2s;
        }
        .social-v2 a:hover { color: #5D5FEF; }

        /* Link Lists */
        .footer-links-v2 {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .footer-links-v2 a, .footer-links-v2 button {
          color: #6B7280;
          font-weight: 500;
          font-size: 0.95rem;
          transition: all 0.2s;
          text-decoration: none;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: left;
          font-family: inherit;
        }
        .footer-links-v2 a:hover, .footer-links-v2 button:hover { color: #5D5FEF; }

        /* Gallery Grid */
        .gallery-v2-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          max-width: 250px;
        }
        .gallery-v2-grid img {
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          border-radius: 8px;
        }

        /* Bottom Footer */
        .footer-v2-bottom {
          border-top: 1px solid #E5E7EB;
          padding-top: 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #6B7280;
          font-size: 0.95rem;
          font-weight: 600;
        }

        .lang-selector {
          background: white;
          border: 1px solid #E5E7EB;
          padding: 8px 15px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }
        .flag-icon {
          width: 20px;
          height: auto;
        }
      `}</style>

      <div className="footer-container">
        {/* Newsletter Section */}
        <div className="newsletter-bar">
          <h2 className="newsletter-title">Get Updated The Our Latest Newsletter</h2>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button className="btn-subscribe-v2">
              Subscribe <Search size={18} />
            </button>
          </div>
        </div>

        {/* Main Columns */}
        <div className="footer-main-grid">
          <div className="footer-v2-col">
            <a href="#" className="footer-v2-logo">Tri<span>p</span>vendor</a>
            <div className="contact-row">
              <div className="contact-item-v2">
                <div className="contact-circle"><Phone size={24} /></div>
                <div className="contact-text-v2">
                  <span className="contact-label">Call Us</span>
                  <span className="contact-value">+88(09)533309</span>
                </div>
              </div>
              <div className="contact-item-v2">
                <div className="contact-circle"><Mail size={24} /></div>
                <div className="contact-text-v2">
                  <span className="contact-label">Mail Us</span>
                  <span className="contact-value">info@example.com</span>
                </div>
              </div>
            </div>
            
            <span className="app-promo-label">Your All-In-One Travel App</span>
            <div className="app-btn-group">
              <div className="store-pill">
                <Apple size={24} fill="currentColor" />
                <div className="store-pill-text">
                  <span className="store-top">Download on the</span>
                  <span className="store-bottom">Apple Store</span>
                </div>
              </div>
              <div className="store-pill">
                <Play size={20} fill="currentColor" />
                <div className="store-pill-text">
                  <span className="store-top">Download on the</span>
                  <span className="store-bottom">Apple Store</span>
                </div>
              </div>
            </div>

            <div className="social-v2">
              <a href="#"><Facebook size={20} /></a>
              <a href="#"><Instagram size={20} /></a>
              <a href="#"><Twitter size={20} /></a>
              <a href="#"><Linkedin size={20} /></a>
            </div>
          </div>

          <div className="footer-v2-col">
            <h3>Quick Links</h3>
            <ul className="footer-links-v2">
              <li><a href="#">Quest</a></li>
              <li><a href="#">Elite</a></li>
              <li><a href="#">Voyage</a></li>
              <li><a href="#">News</a></li>
            </ul>
          </div>

          <div className="footer-v2-col">
            <h3>Useful Links</h3>
            <ul className="footer-links-v2">
              <li><button onClick={onPlansClick}>Plans</button></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Privacy And Policies</a></li>
              <li><a href="#">Terms And Conditions</a></li>
            </ul>
          </div>

          <div className="footer-v2-col">
            <h3>Gallery</h3>
            <div className="gallery-v2-grid">
              {galleryImages.map((src, i) => (
                <img key={i} src={src} alt={`Travel ${i}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-v2-bottom">
          <p>© 2025 TripVendor LLC All rights reserved.</p>
          <div className="lang-selector">
            <img src="https://flagcdn.com/w20/us.png" alt="US Flag" className="flag-icon" />
            <span>EN</span>
            <ChevronDown size={14} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
