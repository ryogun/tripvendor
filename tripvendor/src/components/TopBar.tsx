
import React from 'react';
import { Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, User, Lock } from 'lucide-react';

interface TopBarProps {
  isLoggedIn: boolean;
  userData?: {
    name: string;
    email: string;
    address: string;
  };
}

const TopBar: React.FC<TopBarProps> = ({ isLoggedIn, userData }) => {
  return (
    <div className="top-bar">
      <style>{`
        .top-bar {
          background-color: #1a1a1a;
          color: rgba(255, 255, 255, 0.8);
          padding: 10px 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .top-bar-left {
          display: flex;
          gap: 25px;
          align-items: center;
        }
        .info-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .top-bar-right {
          display: flex;
          gap: 20px;
          align-items: center;
        }
        .social-links {
          display: flex;
          gap: 15px;
        }
        .social-links a {
          color: rgba(255, 255, 255, 0.6);
          transition: color 0.2s;
        }
        .social-links a:hover {
          color: white;
        }
        .login-alert {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #FF6B35;
          font-weight: 700;
        }
        @media (max-width: 768px) {
          .top-bar { padding: 10px 20px; flex-direction: column; gap: 10px; text-align: center; }
          .top-bar-left { flex-direction: column; gap: 5px; }
        }
      `}</style>
      <div className="top-bar-left">
        {isLoggedIn && userData ? (
          <>
            <div className="info-item">
              <User size={14} color="#FF6B35" />
              <span>{userData.name}</span>
            </div>
            <div className="info-item">
              <Mail size={14} color="#FF6B35" />
              <span>{userData.email}</span>
            </div>
            <div className="info-item">
              <MapPin size={14} color="#FF6B35" />
              <span>{userData.address}</span>
            </div>
          </>
        ) : (
          <div className="login-alert">
            <Lock size={14} />
            <span>Please login to access all features & exclusive packages</span>
          </div>
        )}
      </div>
      <div className="top-bar-right">
        <div className="social-links">
          <a href="#"><Facebook size={14} /></a>
          <a href="#"><Instagram size={14} /></a>
          <a href="#"><Twitter size={14} /></a>
          <a href="#"><Linkedin size={14} /></a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
