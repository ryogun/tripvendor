
import React from 'react';
import { MapPin, MoveRight, ChevronDown, ListFilter, Play, ExternalLink } from 'lucide-react';

interface TourPackage {
  id: number;
  title: string;
  location: string;
  price: string;
  image: string;
  isFeatured?: boolean;
}

const PackageFilterList: React.FC = () => {
  const packages: TourPackage[] = [
    { id: 1, title: "History And Hauntings Of Walking Tour", location: "Arizona City, Arizona, United States", price: "249", image: "https://images.unsplash.com/photo-1541339907198-e087563f3f36?q=80&w=400", isFeatured: true },
    { id: 2, title: "Marrakech Day Trip With Camel Ride From Casablanca", location: "Casablanca, Casablanca-Settat, Morocco", price: "399", image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=400", isFeatured: true },
    { id: 3, title: "Ibiza : The Most Beautiful Places For Tour", location: "Ibiza, Islas Baleares, Spain", price: "999", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400" },
    { id: 4, title: "Avoid The Crowd At Grandcase Beach In St Martin", location: "Teknaf, Cox's Bazar, Bangladesh", price: "999", image: "https://images.unsplash.com/photo-1506929113614-44d5c623be0b?q=80&w=400" },
    { id: 5, title: "Ibiza - Secret Spots Tour In Land Rover Defender", location: "Ibiza, Islas Baleares, Spain", price: "399", image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=400" },
    { id: 6, title: "Ibiza Highlights: Ultimate Shore Excursion", location: "Ibiza, Islas Baleares, Spain", price: "499", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400" },
    { id: 7, title: "Full Day Tour To Avila & Segovia From Madrid", location: "Madrid, Madrid, Spain", price: "269", image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=400" },
    { id: 8, title: "Two Cities In One Day: Segovia, Avila & From Madrid", location: "Madrid, Madrid, Spain", price: "399", image: "https://images.unsplash.com/photo-1543783232-af41feaf5ec1?q=80&w=400" },
  ];

  return (
    <div className="package-list-container">
      <style>{`
        .package-list-container {
          padding: 40px 60px 80px;
          background-color: #f9faff;
        }
        
        /* Filter Bar */
        .filter-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          flex-wrap: wrap;
          gap: 15px;
        }
        .filter-left { display: flex; gap: 15px; }
        .btn-advanced {
          background-color: #5D5FEF;
          color: white;
          border: none;
          padding: 10px 24px;
          border-radius: 8px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }
        .select-box {
          background: white;
          border: 1px solid #E5E7EB;
          padding: 10px 15px;
          border-radius: 8px;
          color: #6B7280;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 40px;
          cursor: pointer;
        }

        /* Grid */
        .tour-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        @media (max-width: 1200px) { .tour-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .tour-grid { grid-template-columns: 1fr; } }

        /* Card */
        .tour-card {
          background: #f0f3ff; /* Warna background card sesuai gambar */
          border-radius: 12px;
          overflow: hidden;
          transition: transform 0.2s;
        }
        .tour-card:hover { transform: translateY(-5px); }
        
        .card-img-box {
          position: relative;
          height: 200px;
          width: 100%;
        }
        .card-img-box img {
          width: 100%; height: 100%; object-fit: cover;
        }
        .price-badge-circle {
          position: absolute;
          top: 12px; left: 12px;
          background: #5D5FEF;
          color: white;
          width: 60px; height: 60px;
          border-radius: 50%;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          font-weight: 800; font-size: 0.85rem;
        }
        .price-badge-circle span { font-size: 0.6rem; font-weight: 500; }
        
        .featured-label {
          position: absolute;
          bottom: 12px; left: 12px;
          background: rgba(0,0,0,0.5);
          color: white;
          font-size: 0.65rem;
          font-weight: 800;
          padding: 4px 12px;
          border-radius: 12px;
          text-transform: uppercase;
        }
        .img-icons {
          position: absolute;
          bottom: 12px; right: 12px;
          display: flex; gap: 8px;
          color: white;
        }

        .card-body { padding: 20px; }
        .card-title {
          font-size: 1rem; font-weight: 800; color: #111827;
          margin-bottom: 12px; line-height: 1.4;
          height: 2.8em; overflow: hidden;
          display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
        }
        .card-loc {
          display: flex; align-items: flex-start; gap: 6px;
          color: #6B7280; font-size: 0.75rem; margin-bottom: 20px;
        }

        .btn-book-now {
          background: white;
          color: #5D5FEF;
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          font-weight: 800;
          font-size: 0.85rem;
          display: flex; align-items: center; gap: 10px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-book-now:hover { background: #f0f0ff; }
        .arrow-circle-blue {
          background: #5D5FEF; color: white;
          width: 24px; height: 24px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
        }

        /* Pagination */
        .pagination {
          display: flex; justify-content: center; gap: 10px;
          margin-top: 50px; align-items: center;
        }
        .page-btn {
          width: 40px; height: 40px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: #f3f4f6; color: #6B7280; font-weight: 700;
          cursor: pointer; transition: all 0.2s;
        }
        .page-btn.active { background: white; color: #5D5FEF; box-shadow: 0 4px 10px rgba(0,0,0,0.05); }
        .page-btn:hover { background: #e5e7eb; }
      `}</style>

      <div className="filter-bar">
        <div className="filter-left">
          <button className="btn-advanced">
            <ListFilter size={18} />
            Advanced
          </button>
          <div className="select-box">
            Select Destination
            <ChevronDown size={16} />
          </div>
        </div>
        <div className="select-box">
          Date (Desc)
          <ChevronDown size={16} />
        </div>
      </div>

      <div className="tour-grid">
        {packages.map((pkg) => (
          <div key={pkg.id} className="tour-card">
            <div className="card-img-box">
              <img src={pkg.image} alt={pkg.title} />
              <div className="price-badge-circle">
                ₹{pkg.price}
                <span>/ person</span>
              </div>
              {pkg.isFeatured && <div className="featured-label">FEATURED</div>}
              <div className="img-icons">
                <Play size={14} fill="white" />
                <ExternalLink size={14} />
              </div>
            </div>
            <div className="card-body">
              <h3 className="card-title">{pkg.title}</h3>
              <div className="card-loc">
                <MapPin size={14} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{pkg.location}</span>
              </div>
              <button className="btn-book-now">
                Book Now
                <div className="arrow-circle-blue"><MoveRight size={14} /></div>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <div className="page-btn">«</div>
        <div className="page-btn">1</div>
        <div className="page-btn active">2</div>
        <div className="page-btn">»</div>
      </div>
    </div>
  );
};

export default PackageFilterList;
