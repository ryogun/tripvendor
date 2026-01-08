
import React from 'react';
import { ChevronDown, Send, MoveRight } from 'lucide-react';

const BookingCard: React.FC = () => {
  const fields = [
    { label: 'Destination', value: 'Select Duration' },
    { label: 'All Activity', value: 'Select Duration' },
    { label: 'Departure Date', value: 'E.G. 21-04-2025' },
    { label: 'Guest', value: 'Select A Slot' }
  ];

  return (
    <div className="booking-card">
      <style>{`
        .booking-card {
          background: white;
          border-radius: 24px;
          padding: 40px;
          width: 100%;
          max-width: 440px;
          box-shadow: none; /* Shadow removed as per user request */
          border: 1px solid #f3f4f6; /* Subtle border for definition without shadow */
        }
        .card-title {
          font-size: 1.6rem;
          font-weight: 800;
          color: #111827;
          line-height: 1.2;
          margin-bottom: 15px;
        }
        .card-subtitle {
          font-size: 0.9rem;
          color: #6B7280;
          margin-bottom: 35px;
        }
        .card-subtitle span { color: #5D5FEF; font-weight: 800; }

        .booking-fields {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .booking-field {
          border: 1px solid #f3f4f6;
          border-radius: 12px;
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.2s;
          background: #fafafa;
        }
        .booking-field:hover { 
          border-color: #5D5FEF; 
          background: white;
        }
        
        .field-left {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        .field-icon {
          color: #FF9F43;
          display: flex;
        }
        .field-details {
          display: flex;
          flex-direction: column;
        }
        .label {
          font-size: 0.75rem;
          color: #9CA3AF;
          margin-bottom: 2px;
          font-weight: 600;
        }
        .value {
          font-size: 0.95rem;
          font-weight: 700;
          color: #111827;
        }
        .chevron { color: #D1D5DB; }

        .search-btn-wrapper {
          background: #f3f4f6;
          border-radius: 12px;
          margin-top: 30px;
          padding: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: background 0.2s;
        }
        .search-btn-wrapper:hover {
          background: #e5e7eb;
        }
        .search-label {
          font-size: 1.1rem;
          font-weight: 800;
          color: #5D5FEF;
          padding-left: 10px;
        }
        .search-icon-circle {
          background: #5D5FEF;
          color: white;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      <h3 className="card-title">Looking For Tours Or Destination</h3>
      <p className="card-subtitle">One site <span>36400+</span> most popular experience.</p>

      <div className="booking-fields">
        {fields.map((f, i) => (
          <div key={i} className="booking-field">
            <div className="field-left">
              <div className="field-icon"><Send size={18} style={{ transform: 'rotate(-45deg)' }} /></div>
              <div className="field-details">
                <span className="label">{f.label}</span>
                <span className="value">{f.value}</span>
              </div>
            </div>
            <div className="chevron"><ChevronDown size={18} /></div>
          </div>
        ))}
      </div>

      <div className="search-btn-wrapper">
        <span className="search-label">Search</span>
        <div className="search-icon-circle"><MoveRight size={20} /></div>
      </div>
    </div>
  );
};

export default BookingCard;
