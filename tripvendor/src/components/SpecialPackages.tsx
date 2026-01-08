
import React from 'react';
import { 
  MapPin, Star, Video, Camera, MoveRight, 
  Plane, Palmtree, Globe, Anchor, Backpack, 
  Map, Compass,
} from 'lucide-react';

interface Package {
  id: number;
  title: string;
  location: string;
  price: string;
  oldPrice?: string;
  rating: number;
  reviews: number;
  image: string;
  featured?: boolean;
  discount?: string;
}

const SpecialPackages: React.FC = () => {
  const packages: Package[] = [
    {
      id: 1,
      title: "History And Hauntings Of Walking Tour",
      location: "Non voluptates quibu",
      price: "249",
      rating: 0,
      reviews: 0,
      image: "https://images.unsplash.com/photo-1541339907198-e087563f3f36?q=80&w=400&auto=format&fit=crop",
      featured: true,
      discount: "50% OFF"
    },
    {
      id: 2,
      title: "Marrakech Day Trip With Camel Ride From Casablanca",
      location: "B, Boulevard Moulay Youssef",
      price: "399",
      rating: 0,
      reviews: 0,
      image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=400&auto=format&fit=crop",
      featured: true
    },
    {
      id: 3,
      title: "Chicago Architecture River Cruise",
      location: "94 West Old Court",
      price: "599",
      rating: 5,
      reviews: 1,
      image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "2024 Chicago 3 Night Stay Program",
      location: "Nihil in voluptas cu",
      price: "299",
      rating: 0,
      reviews: 0,
      image: "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 5,
      title: "Guided Arizona Desert Tour By ATV Tour",
      location: "Ea voluptatem quis",
      price: "699",
      rating: 0,
      reviews: 0,
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 6,
      title: "Greater Male Explorer - City Tour By Car Or By Walking",
      location: "94 West Old Court",
      price: "359.1",
      rating: 0,
      reviews: 0,
      image: "https://images.unsplash.com/photo-1506929113614-44d5c623be0b?q=80&w=400&auto=format&fit=crop",
      discount: "₹10 OFF"
    }
  ];

  return (
    <section className="packages-section">
      <style>{`
        .packages-section {
          padding: 100px 60px;
          background-color: #f4f7fe;
          position: relative;
          overflow: hidden;
          text-align: center;
        }

        /* Decorative Background Elements */
        .bg-decor {
          position: absolute;
          color: #5D5FEF;
          opacity: 0.04;
          z-index: 0;
          pointer-events: none;
        }
        .decor-1 { top: 5%; left: 5%; transform: rotate(-15deg); }
        .decor-2 { top: 15%; right: 10%; transform: rotate(20deg); }
        .decor-3 { bottom: 10%; left: 8%; transform: rotate(10deg); }
        .decor-4 { bottom: 15%; right: 5%; transform: rotate(-25deg); }
        .decor-5 { top: 40%; left: 2%; transform: rotate(45deg); }
        .decor-6 { top: 60%; right: 3%; transform: rotate(-10deg); }
        .decor-7 { top: 50%; left: 45%; opacity: 0.02; }

        .section-header {
          margin-bottom: 60px;
          position: relative;
          z-index: 1;
        }
        .section-tag {
          color: #5D5FEF;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 10px;
          display: block;
        }
        .section-title {
          font-size: 3rem;
          font-weight: 900;
          color: #111827;
        }

        .packages-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 1024px) {
          .packages-grid { grid-template-columns: repeat(2, 1fr); }
          .packages-section { padding: 80px 20px; }
        }
        @media (max-width: 768px) {
          .packages-grid { grid-template-columns: 1fr; }
        }

        .package-card {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0,0,0,0.03);
          transition: transform 0.3s ease;
          display: flex;
          flex-direction: column;
          text-align: left;
          padding: 20px;
          border: 1px solid rgba(0,0,0,0.03);
        }
        .package-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.06);
          border-color: rgba(93, 95, 239, 0.1);
        }

        .card-image-wrapper {
          position: relative;
          width: 100%;
          height: 240px;
          border-radius: 18px;
          overflow: hidden;
          margin-bottom: 20px;
        }
        .card-image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .badge {
          position: absolute;
          padding: 6px 14px;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 800;
          color: white;
          text-transform: uppercase;
        }
        .badge-featured {
          background: #FF6B35;
          top: 15px;
          left: 15px;
        }
        .badge-discount {
          background: #FF6B35;
          top: 15px;
          right: 15px;
        }

        .card-content {
          flex: 1;
        }
        .card-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #111827;
          margin-bottom: 12px;
          line-height: 1.4;
          height: 3.2em;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .card-meta {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #6B7280;
          font-size: 0.85rem;
          margin-bottom: 15px;
        }

        .rating-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 25px;
          border-bottom: 1px solid #f3f4f6;
          padding-bottom: 15px;
        }
        .stars {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #6B7280;
          font-size: 0.8rem;
          font-weight: 700;
        }
        .star-icon { color: #5D5FEF; }
        
        .media-icons {
          display: flex;
          gap: 12px;
          color: #374151;
        }

        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .btn-book {
          background: #5D5FEF;
          color: white;
          padding: 10px 18px;
          border-radius: 99px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          transition: background 0.2s;
        }
        .btn-book:hover { background: #4a4cd9; }
        .btn-arrow-circle {
          background: white;
          color: #5D5FEF;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .price-tag {
          text-align: right;
        }
        .price-value {
          font-size: 1.4rem;
          font-weight: 900;
          color: #111827;
        }
        .price-label {
          font-size: 0.75rem;
          color: #9CA3AF;
          font-weight: 500;
        }
      `}</style>

      {/* Decorative Icons */}
      <Plane className="bg-decor decor-1" size={120} strokeWidth={0.5} />
      <Palmtree className="bg-decor decor-2" size={140} strokeWidth={0.5} />
      <Compass className="bg-decor decor-3" size={100} strokeWidth={0.5} />
      <Globe className="bg-decor decor-4" size={130} strokeWidth={0.5} />
      <Anchor className="bg-decor decor-5" size={80} strokeWidth={0.5} />
      <Backpack className="bg-decor decor-6" size={90} strokeWidth={0.5} />
      <Map className="bg-decor decor-7" size={200} strokeWidth={0.5} />

      <div className="section-header">
        <span className="section-tag">Special Packages</span>
        <h2 className="section-title">Pick Your Package And Go!</h2>
      </div>

      <div className="packages-grid">
        {packages.map((pkg) => (
          <div key={pkg.id} className="package-card">
            <div className="card-image-wrapper">
              <img src={pkg.image} alt={pkg.title} />
              {pkg.featured && <span className="badge badge-featured">Featured</span>}
              {pkg.discount && <span className="badge badge-discount">{pkg.discount}</span>}
            </div>

            <div className="card-content">
              <h3 className="card-title">{pkg.title}</h3>
              <div className="card-meta">
                <MapPin size={16} />
                <span>{pkg.location}</span>
              </div>

              <div className="rating-row">
                <div className="stars">
                  <Star className="star-icon" size={14} fill={pkg.rating > 0 ? "#5D5FEF" : "transparent"} />
                  <span>{pkg.rating.toFixed(2)} BY {pkg.reviews} REVIEWS</span>
                </div>
                <div className="media-icons">
                  <Video size={18} />
                  <Camera size={18} />
                </div>
              </div>
            </div>

            <div className="card-footer">
              <button className="btn-book">
                Book Now
                <div className="btn-arrow-circle"><MoveRight size={14} /></div>
              </button>
              <div className="price-tag">
                <div className="price-value">₹{pkg.price}</div>
                <div className="price-label">/Per Person</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecialPackages;
