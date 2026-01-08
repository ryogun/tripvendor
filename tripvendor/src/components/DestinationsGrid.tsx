
import React from 'react';

const DestinationsGrid: React.FC = () => {
  const destinations = [
    { id: 1, name: 'Vienna', places: '10+ Places', type: 'square', img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Ibiza', places: '10+ Places', type: 'circle', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Koh Hong Island', places: '9+ Places', type: 'square', img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'Casablanca', places: '10+ Places', type: 'circle', img: 'https://images.unsplash.com/photo-1541812165640-692dfec0332f?q=80&w=400&auto=format&fit=crop' },
    { id: 5, name: 'Chicago', places: '10+ Places', type: 'square', img: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?q=80&w=400&auto=format&fit=crop' },
  ];

  const tickers = [
    { bg: '#FF9F43', text: 'Eco-Friendly Travel Options • Group Booking Discounts • Real-Time Itinerary Updates • Expert Platform •' },
    { bg: '#5D5FEF', text: 'Exclusive Travel Packages • Customer Support • Verified Customer Reviews • Secure Online Booking •' }
  ];

  // Duplikasi data untuk efek infinite scroll yang mulus
  const doubledDestinations = [...destinations, ...destinations, ...destinations];
  const reversedDoubled = [...destinations].reverse().concat([...destinations].reverse()).concat([...destinations].reverse());

  return (
    <section className="destinations-grid-section">
      <style>{`
        .destinations-grid-section {
          padding-bottom: 100px;
          overflow: hidden;
          background: #fff;
        }

        /* Ticker Styling */
        .ticker-container {
          width: 100%;
          overflow: hidden;
          white-space: nowrap;
          padding: 15px 0;
          display: flex;
        }
        .ticker-orange { background: #FF9F43; }
        .ticker-purple { background: #5D5FEF; margin-top: -1px; }

        .ticker-content {
          display: inline-block;
          animation: ticker-left 40s linear infinite;
          color: white;
          font-weight: 700;
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        @keyframes ticker-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* Marquee Container for Destinations */
        .marquee-wrapper {
          width: 100%;
          overflow: hidden;
          margin-top: 60px;
          position: relative;
        }

        .marquee-track {
          display: flex;
          gap: 40px;
          width: max-content;
          /* Bergerak ke kanan */
          animation: slideRight 50s linear infinite;
        }

        .marquee-track.reverse {
          /* Baris kedua bisa bergerak lebih cepat atau lambat */
          animation: slideRight 60s linear infinite reverse;
          margin-top: 50px;
        }

        @keyframes slideRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .dest-item {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 200px; /* Ukuran tetap agar konsisten dalam track */
        }

        .img-wrapper {
          width: 180px;
          height: 180px;
          margin-bottom: 20px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          transition: transform 0.3s ease;
          background: #f9fafb;
        }
        
        .img-wrapper:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.12);
        }

        .img-wrapper.square {
          border-radius: 24px;
        }

        .img-wrapper.circle {
          border-radius: 50%;
        }

        .img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .dest-name {
          font-weight: 800;
          color: #111827;
          font-size: 1.1rem;
          margin-bottom: 4px;
          white-space: nowrap;
        }

        .dest-places {
          color: #6B7280;
          font-size: 0.85rem;
          font-weight: 500;
          white-space: nowrap;
        }
      `}</style>

      {/* Tickers Atas */}
      {tickers.map((ticker, idx) => (
        <div key={idx} className={`ticker-container ${idx === 0 ? 'ticker-orange' : 'ticker-purple'}`}>
          <div className="ticker-content">
            {ticker.text} {ticker.text}
          </div>
        </div>
      ))}

      {/* Baris Pertama Destinasi - Bergeser ke Kanan */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {doubledDestinations.map((dest, idx) => (
            <div key={`r1-${idx}`} className="dest-item">
              <div className={`img-wrapper ${dest.type}`}>
                <img src={dest.img} alt={dest.name} />
              </div>
              <h4 className="dest-name">{dest.name}</h4>
              <span className="dest-places">{dest.places}</span>
            </div>
          ))}
        </div>

        {/* Baris Kedua Destinasi - Bergeser ke Kiri (Reverse) agar Dinamis */}
        <div className="marquee-track reverse">
          {reversedDoubled.map((dest, idx) => (
            <div key={`r2-${idx}`} className="dest-item">
              <div className={`img-wrapper ${dest.type}`}>
                <img src={dest.img} alt={dest.name} />
              </div>
              <h4 className="dest-name">{dest.name}</h4>
              <span className="dest-places">Explore Places</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsGrid;
