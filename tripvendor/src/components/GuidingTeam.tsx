
import React from 'react';
import { Facebook, Instagram, Twitter, Plane, Cloud } from 'lucide-react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bgColor: string;
}

const GuidingTeam: React.FC = () => {
  const team: TeamMember[] = [
    {
      id: 1,
      name: "Alexandra Roberts",
      role: "Travel Consultant",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
      bgColor: "#f3703d"
    },
    {
      id: 2,
      name: "Michael Thompson",
      role: "Operations Manager",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300&auto=format&fit=crop",
      bgColor: "#fb9fb1"
    },
    {
      id: 3,
      name: "Sophia Chen",
      role: "Marketing Specialist",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=300&auto=format&fit=crop",
      bgColor: "#56ccf2"
    },
    {
      id: 4,
      name: "Michel Smith",
      role: "Tourist Guide",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
      bgColor: "#f2c94c"
    }
  ];

  return (
    <section className="team-section">
      <style>{`
        .team-section {
          padding: 100px 60px;
          background-color: #f5f7ff; /* Latar belakang biru pucat sesuai gambar */
          position: relative;
          text-align: center;
          overflow: hidden;
        }

        /* Dekorasi Pesawat & Awan */
        .decor {
          position: absolute;
          color: #5D5FEF;
          opacity: 0.15;
          pointer-events: none;
        }
        .plane-top-left {
          top: 40px;
          left: 40px;
          transform: rotate(-10deg);
        }
        .cloud-top-right {
          top: 80px;
          right: 60px;
        }
        .plane-bottom-right {
          bottom: 40px;
          right: 120px;
          transform: rotate(15deg);
        }

        .team-header {
          max-width: 800px;
          margin: 0 auto 80px;
          position: relative;
          z-index: 1;
        }
        .team-tag {
          color: #5D5FEF;
          font-weight: 700;
          font-size: 0.85rem;
          margin-bottom: 12px;
          display: block;
        }
        .team-title {
          font-size: 3.5rem;
          font-weight: 900;
          color: #111827;
          margin-bottom: 25px;
          letter-spacing: -1px;
        }
        .team-desc {
          color: #6B7280;
          font-size: 1rem;
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
        }

        .team-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 1200px) {
          .team-grid { grid-template-columns: repeat(2, 1fr); gap: 40px; }
          .team-section { padding: 80px 20px; }
        }
        @media (max-width: 640px) {
          .team-grid { grid-template-columns: 1fr; }
          .team-title { font-size: 2.5rem; }
        }

        .team-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: transform 0.3s ease;
        }
        .team-card:hover {
          transform: translateY(-10px);
        }

        .image-outer {
          width: 210px;
          height: 210px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: -50px;
          position: relative;
          z-index: 2;
          overflow: hidden;
        }
        .image-outer img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          border: 8px solid rgba(255,255,255,0.2);
        }

        .info-box {
          background: white;
          width: 100%;
          padding: 70px 20px 30px;
          border-radius: 15px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.03);
          text-align: center;
        }

        .role-label {
          color: #FF6B35;
          font-size: 0.85rem;
          font-weight: 700;
          margin-bottom: 10px;
          display: block;
        }
        .name-label {
          font-size: 1.35rem;
          font-weight: 800;
          color: #111827;
          margin-bottom: 25px;
          display: block;
        }

        .social-icons {
          display: flex;
          justify-content: center;
          gap: 12px;
        }
        .icon-circle {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid #f0f0f0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6B7280;
          transition: all 0.2s ease;
        }
        .icon-circle:hover {
          background: #5D5FEF;
          color: white;
          border-color: #5D5FEF;
          transform: translateY(-2px);
        }
      `}</style>

      {/* Decorative Elements */}
      <Plane className="decor plane-top-left" size={100} strokeWidth={0.5} />
      <Cloud className="decor cloud-top-right" size={80} strokeWidth={0.5} />
      <Plane className="decor plane-bottom-right" size={120} strokeWidth={0.5} />

      <div className="team-header">
        <span className="team-tag">Our Team</span>
        <h2 className="team-title">Tours Guiding Team</h2>
        <p className="team-desc">
          Our attraction passes save you more than buying individual tickets for your tour package system. 
          Our attraction passes save you more than for your travelling.
        </p>
      </div>

      <div className="team-grid">
        {team.map((member) => (
          <div key={member.id} className="team-card">
            <div className="image-outer" style={{ backgroundColor: member.bgColor }}>
              <img src={member.image} alt={member.name} />
            </div>
            <div className="info-box">
              <span className="role-label">{member.role}</span>
              <span className="name-label">{member.name}</span>
              <div className="social-icons">
                <a href="#" className="icon-circle"><Facebook size={18} /></a>
                <a href="#" className="icon-circle"><Instagram size={18} /></a>
                <a href="#" className="icon-circle"><Twitter size={18} /></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GuidingTeam;
