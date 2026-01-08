
import React, { useEffect, useRef, useState } from 'react';
import { 
  MapPin, Check, Star, Coffee, Flame, Utensils, 
  Bath, MoveRight, Calendar, User, Mail, Phone,
  ChevronDown, Minus, Plus, ChevronLeft, ChevronRight
} from 'lucide-react';

interface PackageDetailsContentProps {
  destinationName: string;
}

const PackageDetailsContent: React.FC<PackageDetailsContentProps> = ({ destinationName }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  // State untuk Date Picker
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2025, 3, 15)); // Default April 15, 2025
  const [showCalendar, setShowCalendar] = useState(false);
  const [viewDate, setViewDate] = useState<Date>(new Date(2025, 3, 1)); // Tanggal untuk navigasi bulan di kalender

  useEffect(() => {
    if (mapRef.current && !leafletMap.current) {
      // @ts-ignore - Leaflet is loaded via script tag
      const L = window.L;
      if (L) {
        leafletMap.current = L.map(mapRef.current).setView([-7.7956, 110.3695], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(leafletMap.current);
        L.marker([-7.7956, 110.3695]).addTo(leafletMap.current)
          .bindPopup('Tour Destination Location')
          .openPopup();
      }
    }

    // Close calendar on click outside
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const total = (adults * 149.50) + (children * 75) + (infants * 0);

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  // Logika Kalender
  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    setSelectedDate(newDate);
    setShowCalendar(false);
  };

  const renderCalendarTable = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const totalDays = daysInMonth(year, month);
    const startDay = firstDayOfMonth(year, month);
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    
    const days = [];
    // Padding for days of previous month
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }
    // Days of current month
    for (let d = 1; d <= totalDays; d++) {
      const isSelected = selectedDate.getDate() === d && 
                         selectedDate.getMonth() === month && 
                         selectedDate.getFullYear() === year;
      days.push(
        <div 
          key={d} 
          className={`calendar-day ${isSelected ? 'selected' : ''}`}
          onClick={() => handleDateClick(d)}
        >
          {d}
        </div>
      );
    }

    return (
      <div className="calendar-dropdown">
        <div className="calendar-header">
          <button onClick={handlePrevMonth}><ChevronLeft size={16} /></button>
          <span>{monthNames[month]} {year}</span>
          <button onClick={handleNextMonth}><ChevronRight size={16} /></button>
        </div>
        <div className="calendar-weekdays">
          <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
        </div>
        <div className="calendar-days-grid">
          {days}
        </div>
      </div>
    );
  };

  return (
    <div className="package-details-page">
      <style>{`
        .package-details-page {
          background-color: white;
          padding: 80px 60px;
        }
        .details-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 40px;
        }

        /* Left Content */
        .main-image {
          width: 100%;
          height: 500px;
          object-fit: cover;
          border-radius: 24px;
          margin-bottom: 30px;
        }
        .loc-tag {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #FF6B35;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 15px;
        }
        .main-title {
          font-size: 2.8rem;
          font-weight: 900;
          color: #111827;
          margin-bottom: 30px;
          line-height: 1.1;
        }
        .desc-section p {
          color: #6B7280;
          line-height: 1.7;
          margin-bottom: 20px;
          font-size: 1rem;
        }
        .desc-section b { color: #111827; }

        .experience-section { margin: 50px 0; }
        .section-h { font-size: 1.6rem; font-weight: 800; color: #111827; margin-bottom: 25px; }
        .exp-list { display: grid; grid-template-columns: 1fr; gap: 15px; }
        .exp-item { display: flex; align-items: center; gap: 12px; color: #374151; font-weight: 700; }
        .check-circle { 
          width: 22px; height: 22px; border-radius: 50%; border: 2px solid #5D5FEF; 
          display: flex; align-items: center; justify-content: center; color: #5D5FEF;
        }

        /* Guide Card */
        .guide-card {
          background: #f8fafc;
          border-radius: 24px;
          padding: 40px;
          display: flex;
          gap: 30px;
          margin: 50px 0;
        }
        .guide-img { width: 180px; height: 180px; border-radius: 12px; object-fit: cover; }
        .guide-info h3 { font-size: 1.8rem; font-weight: 900; margin-bottom: 10px; }
        .guide-info .role { color: #FF6B35; font-weight: 800; font-size: 0.85rem; display: block; margin-bottom: 5px; }
        .guide-info .contact { color: #6B7280; font-size: 0.9rem; margin-bottom: 15px; display: block; }
        .guide-desc { color: #6B7280; font-size: 0.95rem; line-height: 1.6; margin-bottom: 20px; }
        .guide-stars { display: flex; gap: 4px; color: #FFB800; }
        .guide-dots { display: flex; gap: 6px; margin-top: 20px; }
        .dot { width: 8px; height: 8px; border-radius: 50%; background: #e2e8f0; }
        .dot.active { width: 20px; border-radius: 10px; background: #5D5FEF; }

        /* Amenities */
        .amenities-section { margin: 50px 0; background: #f8fafc; padding: 40px; border-radius: 24px; }
        .amenity-grid { display: flex; flex-wrap: wrap; gap: 40px; }
        .amenity-item-v2 { display: flex; align-items: center; gap: 12px; font-weight: 700; color: #111827; }
        .amenity-item-v2 svg { color: #5D5FEF; }

        /* Map */
        .map-section { margin: 50px 0; }
        .map-canvas { height: 400px; width: 100%; border-radius: 24px; background: #eee; }

        /* Reviews */
        .review-summary { 
          background: #111827; border-radius: 24px; padding: 50px; display: flex; gap: 60px; color: white; margin: 50px 0;
        }
        .rev-left { text-align: center; border-right: 1px solid rgba(255,255,255,0.1); padding-right: 60px; }
        .rev-left h2 { font-size: 5rem; font-weight: 900; line-height: 1; }
        .rev-left .stars { display: flex; justify-content: center; gap: 5px; color: #FFB800; margin: 15px 0; }
        .rev-right { flex: 1; display: flex; flex-direction: column; gap: 15px; }
        .bar-row { display: flex; align-items: center; gap: 15px; font-size: 0.9rem; }
        .bar-bg { flex: 1; height: 8px; background: rgba(255,255,255,0.1); border-radius: 10px; position: relative; }
        .bar-fill { height: 100%; background: #FFB800; border-radius: 10px; width: 0%; }

        /* Add Review */
        .add-review-card { background: #f8fafc; border-radius: 24px; padding: 40px; margin-top: 50px; }
        .review-ratings-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px; }
        .rating-input { display: flex; align-items: center; justify-content: space-between; font-weight: 700; }
        .rating-input .stars { display: flex; gap: 3px; color: #FFB800; }
        .review-form textarea { 
          width: 100%; height: 180px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 15px; resize: none; outline: none; margin-bottom: 25px;
        }
        .btn-submit-rev { 
          background: #5D5FEF; color: white; padding: 15px 40px; border-radius: 30px; font-weight: 800; border: none; cursor: pointer; display: flex; align-items: center; gap: 10px; 
        }

        /* Sidebar */
        .sidebar { display: flex; flex-direction: column; gap: 30px; }
        .profile-card { background: #f0f3ff; border-radius: 24px; padding: 25px; display: flex; gap: 20px; align-items: center; }
        .p-img { width: 70px; height: 70px; border-radius: 12px; object-fit: cover; }
        .p-info h4 { font-weight: 800; margin-bottom: 4px; }
        .p-info p { font-size: 0.75rem; color: #6B7280; line-height: 1.4; }

        .booking-sidebar-card { background: #f0f3ff; border-radius: 24px; padding: 35px; }
        .booking-sidebar-card h3 { font-size: 1.4rem; font-weight: 900; margin-bottom: 25px; }
        .form-label { font-size: 0.85rem; font-weight: 800; margin-bottom: 10px; display: block; }
        .form-label span { color: red; }
        
        .date-input-wrap { 
          background: white; border-radius: 12px; padding: 12px 15px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px;
          cursor: pointer; position: relative; border: 1px solid transparent; transition: all 0.2s;
        }
        .date-input-wrap:hover { border-color: #5D5FEF; }
        .date-input-wrap input { border: none; outline: none; font-family: inherit; font-weight: 600; cursor: pointer; background: transparent; width: 100%; }
        
        /* Calendar CSS */
        .calendar-dropdown {
          position: absolute;
          top: 100%; left: 0; right: 0;
          background: white;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          margin-top: 10px;
          padding: 15px;
          z-index: 100;
        }
        .calendar-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; font-weight: 800; }
        .calendar-header button { background: none; border: none; cursor: pointer; color: #5D5FEF; }
        .calendar-weekdays { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; text-align: center; font-size: 0.75rem; color: #9CA3AF; font-weight: 700; margin-bottom: 10px; }
        .calendar-days-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; }
        .calendar-day { 
          aspect-ratio: 1; display: flex; align-items: center; justify-content: center; 
          font-size: 0.85rem; font-weight: 600; border-radius: 8px; cursor: pointer;
          transition: all 0.2s;
        }
        .calendar-day:hover:not(.empty) { background: #f0f3ff; color: #5D5FEF; }
        .calendar-day.selected { background: #5D5FEF !important; color: white !important; }
        .calendar-day.empty { cursor: default; }

        .time-options { display: flex; flex-direction: column; gap: 10px; margin-bottom: 25px; }
        .time-opt { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 0.9rem; color: #6B7280; cursor: pointer; }
        .time-opt.active { color: #111827; }
        .radio-circle { width: 18px; height: 18px; border: 2px solid #cbd5e1; border-radius: 50%; position: relative; }
        .time-opt.active .radio-circle { border-color: #5D5FEF; }
        .time-opt.active .radio-circle::after { content: ''; position: absolute; top: 3px; left: 3px; width: 8px; height: 8px; background: #5D5FEF; border-radius: 50%; }

        .ticket-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px; }
        .ticket-info { display: flex; gap: 15px; align-items: center; }
        .ticket-info span:first-child { font-weight: 700; color: #6B7280; width: 60px; }
        .ticket-info .price { font-weight: 800; color: #5D5FEF; }
        .counter { display: flex; align-items: center; gap: 15px; }
        .count-btn { width: 28px; height: 28px; border-radius: 6px; border: 1px solid #cbd5e1; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #6B7280; background: white; }

        .total-row { border-top: 1px solid #e2e8f0; margin-top: 25px; padding-top: 25px; display: flex; justify-content: space-between; align-items: center; }
        .total-row h4 { font-size: 1.4rem; font-weight: 900; }
        .total-row .price-stack { text-align: right; }
        .total-row .main-price { font-size: 1.4rem; font-weight: 900; }
        .total-row .old-price { color: #94a3b8; text-decoration: line-through; margin: 0 5px; font-size: 0.9rem; }
        .total-row .disc { color: #FF6B35; font-size: 0.8rem; font-weight: 800; }

        .btn-book-now-v2 { 
          width: 100%; background: #5D5FEF; color: white; padding: 18px; border-radius: 40px; font-weight: 800; border: none; cursor: pointer; margin-top: 25px; display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 1.1rem;
        }
        .btn-arrow { background: white; color: #5D5FEF; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }

        @media (max-width: 1100px) {
          .details-grid { grid-template-columns: 1fr; }
          .package-details-page { padding: 40px 20px; }
        }
      `}</style>

      <div className="details-grid">
        <div className="content-left">
          <img 
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070" 
            alt="Hero" 
            className="main-image" 
          />
          
          <div className="loc-tag">
            <MapPin size={18} fill="#FF6B35" color="white" />
            <span>Non voluptates quibu, Arizona City, Arizona, United States</span>
          </div>
          
          <h1 className="main-title">History And Hauntings Of Walking Tour</h1>

          <div className="desc-section">
            <p>
              Chicago, a dynamic metropolis on the shores of Lake Michigan, is known for its stunning architecture, vibrant arts scene, and rich history. As the third-largest city in the United States, Chicago offers a diverse range of attractions and experiences for visitors.
            </p>
            <p>
              1. <b>Architectural Wonders:</b> Chicago's skyline is renowned for its striking architecture. Take an architectural boat tour along the Chicago River to see iconic structures like the <b>Willis Tower</b> (formerly Sears Tower), <b>John Hancock Center</b>, and the <b>Chicago Tribune Building</b>. Don't miss the <b>Skydeck</b> on the 103rd floor of the Willis Tower for panoramic views of the city.
            </p>
            <p>
              2. <b>Museums and Culture:</b> The city boasts world-class museums, including the <b>Art Institute of Chicago</b>, home to an extensive collection of Impressionist and Post-Impressionist art, as well as the famous <b>American Gothic</b> by Grant Wood. The <b>Field Museum</b> offers fascinating exhibits on natural history, including Sue, the largest and most complete T. rex fossil ever discovered.
            </p>
            <p>
              3. <b>Millennium Park:</b> This iconic park is a must-visit, featuring the famous <b>Cloud Gate</b> sculpture, affectionately known as "The Bean," and the striking <b>Jay Pritzker Pavilion</b>, designed by Frank Gehry. The park also hosts various concerts, festivals, and cultural events throughout the year.
            </p>
          </div>

          <div className="experience-section">
            <h3 className="section-h">Experience The Difference</h3>
            <div className="exp-list">
              <div className="exp-item"><div className="check-circle"><Check size={14} /></div> Hotel Rent</div>
              <div className="exp-item"><div className="check-circle"><Check size={14} /></div> Food Cost</div>
              <div className="exp-item"><div className="check-circle"><Check size={14} /></div> Travel Cost</div>
              <div className="exp-item"><div className="check-circle"><Check size={14} /></div> High Security</div>
            </div>
          </div>

          <div className="guide-details-section">
            <h3 className="section-h">Guide Details</h3>
            <div className="guide-card">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400" alt="Guide" className="guide-img" />
              <div className="guide-info">
                <span className="role">Tour Guide</span>
                <h3>Manuel Akanji</h3>
                <span className="contact">+11773371438</span>
                <span className="contact">manuelobafemiAkanji265@gmail.com</span>
                <p className="guide-desc">
                  Milan, Italy's fashion and financial capital, seamlessly blends historical grandeur with modern sophistication. Renowned for its iconic landmarks, world-class art, and vibrant cultural scene, Milan offers a dynamic experience for every traveler.
                </p>
                <div className="guide-stars">
                  <Star size={18} fill="#FFB800" />
                  <Star size={18} fill="#FFB800" />
                  <Star size={18} fill="#FFB800" />
                  <Star size={18} fill="#FFB800" />
                  <Star size={18} fill="#FFB800" />
                </div>
                <div className="guide-dots">
                  <div className="dot active"></div>
                  <div className="dot"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="amenities-section">
            <h3 className="section-h">Amenities</h3>
            <div className="amenity-grid">
              <div className="amenity-item-v2"><Bath size={20} /> Hot Tub</div>
              <div className="amenity-item-v2"><Flame size={20} /> BBQ Grill</div>
              <div className="amenity-item-v2"><Utensils size={20} /> Outdoor Dining Area</div>
              <div className="amenity-item-v2"><Flame size={20} /> Fire Pit</div>
            </div>
          </div>

          <div className="map-section">
            <h3 className="section-h">View In Map</h3>
            <div className="map-canvas" ref={mapRef}></div>
          </div>

          <div className="customer-reviews-section">
            <h3 className="section-h">Customer Reviews</h3>
            <div className="review-summary">
              <div className="rev-left">
                <h2>0</h2>
                <div className="stars">
                  <Star size={24} fill="#FFB800" />
                  <Star size={24} fill="#FFB800" />
                  <Star size={24} fill="#FFB800" />
                  <Star size={24} fill="#FFB800" />
                  <Star size={24} fill="#FFB800" />
                </div>
                <p>0+ Reviews</p>
              </div>
              <div className="rev-right">
                <div className="bar-row">
                  <div className="stars"><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /></div>
                  <div className="bar-bg"><div className="bar-fill"></div></div>
                  <span>Services</span>
                </div>
                <div className="bar-row">
                   <div className="stars"><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /></div>
                  <div className="bar-bg"><div className="bar-fill"></div></div>
                  <span>Safety</span>
                </div>
                <div className="bar-row">
                   <div className="stars"><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /></div>
                  <div className="bar-bg"><div className="bar-fill"></div></div>
                  <span>Guides</span>
                </div>
                <div className="bar-row">
                   <div className="stars"><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /></div>
                  <div className="bar-bg"><div className="bar-fill"></div></div>
                  <span>Foods</span>
                </div>
                <div className="bar-row">
                   <div className="stars"><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /></div>
                  <div className="bar-bg"><div className="bar-fill"></div></div>
                  <span>Hotels</span>
                </div>
                <div className="bar-row">
                   <div className="stars"><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /><Star size={16} fill="#FFB800" /></div>
                  <div className="bar-bg"><div className="bar-fill"></div></div>
                  <span>Places</span>
                </div>
              </div>
            </div>
          </div>

          <div className="add-review-section">
            <h3 className="section-h">Clients Reviews</h3>
            <div className="add-review-card">
               <h3 className="section-h" style={{ fontSize: '1.4rem', marginTop: 0 }}>Add Your Reviews</h3>
               <div className="review-ratings-grid">
                  <div className="rating-input">
                    <span>Services</span>
                    <div className="stars"><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /></div>
                  </div>
                  <div className="rating-input">
                    <span>Hotel</span>
                    <div className="stars"><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /></div>
                  </div>
                  <div className="rating-input">
                    <span>Places</span>
                    <div className="stars"><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /></div>
                  </div>
                  <div className="rating-input">
                    <span>Safety</span>
                    <div className="stars"><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /></div>
                  </div>
                  <div className="rating-input">
                    <span>Foods</span>
                    <div className="stars"><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /></div>
                  </div>
                  <div className="rating-input">
                    <span>Guides</span>
                    <div className="stars"><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /><Star size={14} fill="#FFB800" /></div>
                  </div>
               </div>
               
               <div className="review-form">
                  <span className="form-label" style={{ marginBottom: '20px' }}>Leave Feedback</span>
                  <div className="date-input-wrap" style={{ width: 'fit-content', minWidth: '300px', marginBottom: '30px' }}>
                    <span>Select Guide</span>
                    <ChevronDown size={18} />
                  </div>
                  <textarea placeholder="Your comments..."></textarea>
                  <button className="btn-submit-rev">
                    Submit Reviews
                    <div className="btn-arrow" style={{ background: 'white', color: '#5D5FEF' }}><MoveRight size={18} /></div>
                  </button>
               </div>
            </div>
          </div>
        </div>

        <div className="sidebar">
          <div className="profile-card">
            <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200" alt="Admin" className="p-img" />
            <div className="p-info">
              <h4>Alex Hels</h4>
              <p>Member since Apr, 2025</p>
              <p>Email: demovendor@travil.com</p>
              <p>Phone: +8801706871972</p>
            </div>
          </div>

          <div className="booking-sidebar-card">
            <h3>Tour Booking</h3>
            
            <label className="form-label">From Date: <span>*</span></label>
            <div className="date-input-wrap" ref={calendarRef} onClick={() => setShowCalendar(!showCalendar)}>
              <input 
                type="text" 
                readOnly
                value={formatDate(selectedDate)} 
              />
              <Calendar size={18} />
              {showCalendar && renderCalendarTable()}
            </div>

            <label className="form-label">Time:</label>
            <div className="time-options">
              <div className="time-opt active">
                <div className="radio-circle"></div>
                <span>8:00 AM to 8:00 PM</span>
              </div>
              <div className="time-opt">
                <div className="radio-circle"></div>
                <span>8:00 AM to 8:00 PM</span>
              </div>
            </div>

            <label className="form-label">Tickets: <span>*</span></label>
            <div className="ticket-row">
              <div className="ticket-info">
                <span>Adults:</span>
                <span className="price">₹299</span>
              </div>
              <div className="counter">
                <div className="count-btn" onClick={(e) => { e.stopPropagation(); setAdults(Math.max(1, adults - 1)); }}><Minus size={14} /></div>
                <span>{adults}</span>
                <div className="count-btn" onClick={(e) => { e.stopPropagation(); setAdults(adults + 1); }}><Plus size={14} /></div>
              </div>
            </div>

            <div className="ticket-row">
              <div className="ticket-info">
                <span>Children:</span>
                <span className="price">0</span>
              </div>
              <div className="counter">
                <div className="count-btn" onClick={(e) => { e.stopPropagation(); setChildren(Math.max(0, children - 1)); }}><Minus size={14} /></div>
                <span>{children}</span>
                <div className="count-btn" onClick={(e) => { e.stopPropagation(); setChildren(children + 1); }}><Plus size={14} /></div>
              </div>
            </div>

            <div className="ticket-row">
              <div className="ticket-info">
                <span>Infant:</span>
                <span className="price">0</span>
              </div>
              <div className="counter">
                <div className="count-btn" onClick={(e) => { e.stopPropagation(); setInfants(Math.max(0, infants - 1)); }}><Minus size={14} /></div>
                <span>{infants}</span>
                <div className="count-btn" onClick={(e) => { e.stopPropagation(); setInfants(infants + 1); }}><Plus size={14} /></div>
              </div>
            </div>

            <div className="total-row">
              <h4>Total:</h4>
              <div className="price-stack">
                <span className="main-price">₹{total.toFixed(2)}</span>
                <span className="old-price">₹299.00</span>
                <span className="disc">(50% off)</span>
              </div>
            </div>

            <button className="btn-book-now-v2">
              Book Now
              <div className="btn-arrow"><MoveRight size={18} /></div>
            </button>
            
            <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: '#6B7280', fontWeight: 600 }}>
              Need Any Help?
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetailsContent;
