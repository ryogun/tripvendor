
import React from 'react';
import { Calendar, MoveRight } from 'lucide-react';

const BlogSection: React.FC = () => {
  const posts = [
    {
      id: 1,
      date: "14.06.2025",
      title: "A Holiday Rental Is A Perfect Option For You",
      desc: "When planning a vacation, choosing the right accommodation can make all the difference. While hotels offer convenience...",
      image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 2,
      date: "13.06.2025",
      title: "12 Alojamientos Vacacionales Geniales De Costa A Costa",
      desc: "Planning your next vacation? Whether you're craving a beachfront escape, a cozy cabin in the mountains, or a trendy c...",
      image: "https://images.unsplash.com/photo-1520175480921-4edfa0683001?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: 3,
      date: "04.06.2025",
      title: "The Outlook Shipping Doing Container For You",
      desc: "The world of container shipping is constantly evolving, and The Outlook Shipping explores the latest...",
      image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=400&auto=format&fit=crop"
    }
  ];

  return (
    <section className="blog-insights">
      <style>{`
        .blog-insights {
          padding: 100px 60px 40px;
          background-color: #fdf6ef;
          text-align: center;
          position: relative;
        }

        .blog-insights::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: url('https://www.transparenttextures.com/patterns/handmade-paper.png');
          opacity: 0.4;
          pointer-events: none;
        }

        .blog-header {
          margin-bottom: 60px;
          position: relative;
          z-index: 1;
        }
        .blog-tag {
          color: #5D5FEF;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 15px;
          display: block;
        }
        .blog-title {
          font-size: clamp(2rem, 5vw, 3.2rem);
          font-weight: 900;
          color: #111827;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.1;
        }

        .blog-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 1024px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr); }
          .blog-insights { padding: 80px 20px 40px; }
        }
        @media (max-width: 768px) {
          .blog-grid { grid-template-columns: 1fr; }
        }

        .blog-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          text-align: left;
          box-shadow: 0 10px 30px rgba(0,0,0,0.03);
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .blog-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.08);
        }

        .img-container {
          position: relative;
          width: 100%;
          height: 280px;
          overflow: hidden;
          padding: 15px;
        }
        .img-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 15px;
        }

        .date-badge {
          position: absolute;
          bottom: 25px;
          left: 25px;
          background: white;
          padding: 8px 18px;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.85rem;
          font-weight: 800;
          color: #4B5563;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }

        .card-body {
          padding: 5px 30px 30px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .post-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: #111827;
          line-height: 1.4;
          margin-bottom: 15px;
          height: 2.8em;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .read-more-btn {
          width: fit-content;
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 8px 10px 8px 25px;
          border: 1px solid #E5E7EB;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.9rem;
          color: #111827;
          transition: all 0.3s;
        }
        .read-more-btn:hover {
          border-color: #5D5FEF;
          color: #5D5FEF;
        }
        .arrow-circle {
          width: 34px;
          height: 34px;
          background: #5D5FEF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
      `}</style>

      <div className="blog-header">
        <span className="blog-tag">Latest Blog & News</span>
        <h2 className="blog-title">Latest Travel Insights And Destination Guides</h2>
      </div>

      <div className="blog-grid">
        {posts.map((post) => (
          <div key={post.id} className="blog-card">
            <div className="img-container">
              <img src={post.image} alt={post.title} />
              <div className="date-badge">
                <Calendar size={16} color="#5D5FEF" />
                <span>{post.date}</span>
              </div>
            </div>
            <div className="card-body">
              <h3 className="post-title">{post.title}</h3>
              <p style={{ color: '#6B7280', marginBottom: '25px', fontSize: '0.95rem', lineHeight: '1.6' }}>{post.desc}</p>
              <button className="read-more-btn">
                Read More
                <div className="arrow-circle"><MoveRight size={18} /></div>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
