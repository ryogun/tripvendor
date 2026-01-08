
import React from 'react';
import { Check, X, MoveRight, Layers, Award, Briefcase } from 'lucide-react';

const PricingPlans: React.FC = () => {
  const plans = [
    {
      name: "Enterprise",
      duration: "1 Year",
      icon: <Layers size={40} strokeWidth={1.5} />,
      price: "6,999",
      period: "/ 1 Years",
      features: [
        { text: "1 Years Validity", available: true },
        { text: "120 Package Allowed", available: true },
        { text: "25 Featured Package", available: true },
        { text: "All Feature Available", available: true },
        { text: "All features from lower plans", available: true },
        { text: "Detailed sales and booking reports", available: true }
      ]
    },
    {
      name: "Professional",
      duration: "6 Weeks",
      icon: <Award size={40} strokeWidth={1.5} />,
      price: "1,999",
      period: "/ 6 Weeks",
      features: [
        { text: "6 Weeks Validity", available: true },
        { text: "15 Package Allowed", available: true },
        { text: "3 Featured Package", available: true },
        { text: "All Feature Not Available", available: false },
        { text: "Everything in Starter", available: true },
        { text: "Priority in search ranking", available: true },
        { text: "3 featured listings", available: true },
        { text: "Custom branding", available: true },
        { text: "Access to sales reports", available: true }
      ],
      isPopular: true
    },
    {
      name: "Business",
      duration: "6 Months",
      icon: <Briefcase size={40} strokeWidth={1.5} />,
      price: "2,999",
      period: "/ 6 Months",
      features: [
        { text: "6 Months Validity", available: true },
        { text: "35 Package Allowed", available: true },
        { text: "5 Featured Package", available: true },
        { text: "All Feature Not Available", available: false },
        { text: "Everything in Professional", available: true },
        { text: "5 featured listings", available: true },
        { text: "Access to vendor analytics dashboard", available: true },
        { text: "Dedicated account support", available: true }
      ]
    }
  ];

  return (
    <section className="pricing-section">
      <style>{`
        .pricing-section {
          padding: 100px 60px;
          background-color: #ffffff;
          text-align: center;
        }

        .pricing-header {
          margin-bottom: 70px;
        }
        .pricing-tag {
          color: #5D5FEF;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .tag-dot { width: 8px; height: 8px; background: #5D5FEF; border-radius: 50%; }
        .pricing-title {
          font-size: 2.2rem;
          font-weight: 900;
          color: #111827;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.2;
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          max-width: 1300px;
          margin: 0 auto;
        }

        @media (max-width: 1024px) {
          .pricing-grid { grid-template-columns: 1fr; max-width: 500px; }
          .pricing-section { padding: 60px 20px; }
        }

        .plan-card {
          background: white;
          border-radius: 30px;
          padding: 40px;
          border: 1px solid #f0f0f0;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          position: relative;
        }
        .plan-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 60px rgba(0,0,0,0.06);
          border-color: rgba(93, 95, 239, 0.1);
        }

        .icon-box {
          width: 80px;
          height: 80px;
          background: #f7f8ff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #5D5FEF;
          margin-bottom: 30px;
          position: relative;
        }
        .icon-label {
          position: absolute;
          bottom: -10px;
          background: white;
          padding: 4px 15px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 800;
          color: #111827;
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
          white-space: nowrap;
        }

        .plan-name {
          font-size: 1.6rem;
          font-weight: 900;
          color: #111827;
          margin-bottom: 25px;
        }

        .feature-list {
          list-style: none;
          margin-bottom: 40px;
          flex: 1;
        }
        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
          font-size: 0.95rem;
          font-weight: 600;
          color: #6B7280;
        }
        .feature-item.unavailable { color: #D1D5DB; }
        .check-icon { color: #10B981; }
        .x-icon { color: #EF4444; }

        .plan-price {
          font-size: 2.2rem;
          font-weight: 900;
          color: #111827;
          margin-bottom: 30px;
          display: flex;
          align-items: baseline;
        }
        .plan-price span { font-size: 0.85rem; color: #9CA3AF; font-weight: 700; margin-left: 5px; }

        .btn-purchase {
          width: 100%;
          background: #5D5FEF;
          color: white;
          padding: 15px;
          border-radius: 30px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: none;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-purchase:hover { background: #4a4cd9; }
        .arrow-circle {
          background: white;
          color: #5D5FEF;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      <div className="pricing-header">
        <span className="pricing-tag">
          <div className="tag-dot"></div>
          Pricing Plan
          <div className="tag-dot"></div>
        </span>
        <h2 className="pricing-title">Fantastic Pricing Structure Come On Over Today.</h2>
      </div>

      <div className="pricing-grid">
        {plans.map((plan, idx) => (
          <div key={idx} className="plan-card">
            <div className="icon-box">
              {plan.icon}
              <div className="icon-label">{plan.name}</div>
            </div>
            
            <h3 className="plan-name">{plan.duration}</h3>
            
            <ul className="feature-list">
              {plan.features.map((f, i) => (
                <li key={i} className={`feature-item ${!f.available ? 'unavailable' : ''}`}>
                  {f.available ? (
                    <Check size={18} className="check-icon" strokeWidth={3} />
                  ) : (
                    <X size={18} className="x-icon" strokeWidth={3} />
                  )}
                  {f.text}
                </li>
              ))}
            </ul>

            <div className="plan-price">
              ₹{plan.price}
              <span>{plan.period}</span>
            </div>

            <button className="btn-purchase">
              Purchase Now
              <div className="arrow-circle">
                <MoveRight size={14} strokeWidth={3} />
              </div>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PricingPlans;
