
import React from 'react';

interface DestinationItem {
  id: number;
  name: string;
  image: string;
}

interface DestinationsListProps {
  onCardClick?: (name: string) => void;
}

const DestinationsList: React.FC<DestinationsListProps> = ({ onCardClick }) => {
  const destinations: DestinationItem[] = [
    { 
      id: 1, 
      name: "Ibiza, Spain", 
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 2, 
      name: "Nalaguraidhoo, Maldives", 
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 3, 
      name: "Madrid, Spain", 
      image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 4, 
      name: "Saint Martin, Bangladesh", 
      image: "https://images.unsplash.com/photo-1506929113614-44d5c623be0b?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 5, 
      name: "Casablanca, Morocco", 
      image: "https://images.unsplash.com/photo-1541812165640-692dfec0332f?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 6, 
      name: "Dubai, United Arab Emirates", 
      image: "https://images.unsplash.com/photo-1512453979798-5ea403188a67?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 7, 
      name: "Arizona, United States", 
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 8, 
      name: "Chicago, United States", 
      image: "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 9, 
      name: "Misiones, Argentina", 
      image: "https://images.unsplash.com/photo-1580974852861-d306b990aa95?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 10, 
      name: "Rome, Italy", 
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 11, 
      name: "Thimpu, Bhutan", 
      image: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      id: 12, 
      name: "Dhaka, Bangladesh", 
      image: "https://images.unsplash.com/photo-1589182397057-b82d7681b50c?q=80&w=800&auto=format&fit=crop" 
    },
  ];

  return (
    <div className="destinations-list-container">
      <style>{`
        .destinations-list-container {
          padding: 80px 60px;
          background-color: #ffffff;
        }
        
        .dest-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          max-width: 1300px;
          margin: 0 auto;
        }

        .dest-card {
          position: relative;
          height: 250px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
          cursor: pointer;
        }
        .dest-card:hover {
          transform: translateY(-8px);
        }
        .dest-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .dest-label-container {
          position: absolute;
          bottom: 20px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: center;
          padding: 0 20px;
        }
        .dest-label {
          background: white;
          padding: 8px 24px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.95rem;
          color: #111827;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          text-align: center;
          white-space: nowrap;
        }

        /* Pagination */
        .pagination {
          display: flex; justify-content: center; gap: 10px;
          margin-top: 60px; align-items: center;
        }
        .page-btn {
          width: 44px; height: 44px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: #f3f4f6; color: #6B7280; font-weight: 700;
          cursor: pointer; transition: all 0.2s;
        }
        .page-btn.active { background: white; color: #5D5FEF; box-shadow: 0 4px 15px rgba(0,0,0,0.08); }
        .page-btn:hover { background: #e5e7eb; }

        @media (max-width: 1024px) {
          .dest-grid { grid-template-columns: repeat(2, 1fr); }
          .destinations-list-container { padding: 60px 20px; }
        }
        @media (max-width: 640px) {
          .dest-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="dest-grid">
        {destinations.map((dest) => (
          <div key={dest.id} className="dest-card" onClick={() => onCardClick?.(dest.name)}>
            <img src={dest.image} alt={dest.name} loading="lazy" />
            <div className="dest-label-container">
              <div className="dest-label">{dest.name}</div>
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

export default DestinationsList;
