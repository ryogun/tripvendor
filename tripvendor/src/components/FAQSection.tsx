
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "How Do I Book A Trip?",
      answer: "Our packages typically include accommodations, guided tours, airport transfers, and select meals. Please review the package details for specifics."
    },
    {
      question: "What Is The Cancellation Policy?",
      answer: "Cancellations made 30 days prior to departure are eligible for a full refund. Between 15-30 days, a 50% refund is applicable."
    },
    {
      question: "Are Flights Included In The Package Price?",
      answer: "Flight inclusion depends on the specific package. International packages often include round-trip flights, while local tours might not."
    },
    {
      question: "Can I Customize My Itinerary?",
      answer: "Yes! We offer fully customizable itineraries for private groups. Contact our travel consultants to build your dream journey."
    },
    {
      question: "Do You Offer Group Discounts?",
      answer: "We offer significant discounts for groups of 10 or more people. The discount rate increases with the size of the group."
    },
    {
      question: "Is Travel Insurance Included In The Package?",
      answer: "Basic travel insurance is included in our 'Premium' and 'Luxury' tiers. For other tiers, it can be added as an optional extra."
    },
    {
      question: "How Do I Make Changes To My Booking?",
      answer: "You can make changes through your account dashboard or by contacting our support team via phone or email."
    },
    {
      question: "What's Included In My Travel Package?",
      answer: "Standard inclusions are lodging, daily breakfast, transportation between cities, and entrance fees for listed attractions."
    }
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <style>{`
        .faq-section {
          padding: 100px 60px;
          background-color: #ffffff;
          max-width: 1400px;
          margin: 0 auto;
        }

        .faq-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }

        @media (max-width: 1024px) {
          .faq-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .faq-section {
            padding: 80px 20px;
          }
        }

        .faq-header {
          text-align: left;
        }
        .faq-tag {
          color: #5D5FEF;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 15px;
          display: block;
        }
        .faq-title {
          font-size: 3.5rem;
          font-weight: 900;
          color: #111827;
          line-height: 1.1;
          margin-bottom: 40px;
        }
        .faq-illustration-wrap {
          width: 100%;
          max-width: 450px;
          margin-top: 20px;
        }
        .faq-illustration {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 20px;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .faq-item {
          border: 1px solid #f0f0f0;
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
          background: #ffffff;
        }
        .faq-item.active {
          border-color: #5D5FEF;
          box-shadow: 0 10px 25px rgba(93, 95, 239, 0.05);
        }

        .faq-question-btn {
          width: 100%;
          padding: 24px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
        }
        .faq-question-text {
          font-size: 1.1rem;
          font-weight: 800;
          color: #111827;
        }
        .faq-icon {
          color: #5D5FEF;
          transition: transform 0.3s ease;
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease-out, padding 0.4s ease;
          background: #ffffff;
        }
        .faq-item.active .faq-answer {
          max-height: 200px;
        }
        .faq-answer-content {
          padding: 0 30px 24px;
          color: #6B7280;
          font-size: 1rem;
          line-height: 1.6;
        }
      `}</style>

      <div className="faq-grid">
        <div className="faq-header">
          <span className="faq-tag">Frequently Ask Questions</span>
          <h2 className="faq-title">Frequently Ask Questions About Our TripVendor Agency</h2>
          <div className="faq-illustration-wrap">
            <img 
              src="https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=800&auto=format&fit=crop" 
              alt="FAQ Illustration" 
              className="faq-illustration"
            />
          </div>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <button 
                className="faq-question-btn" 
                onClick={() => toggleAccordion(index)}
              >
                <span className="faq-question-text">{faq.question}</span>
                <span className="faq-icon">
                  {activeIndex === index ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
                </span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-content">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
