
import React, { useState } from 'react';
import { X, Mail, Lock, LogIn } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (userData: any) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulasi login sukses
    onLoginSuccess({
      name: "Alex Chandra",
      email: email || "info@tripvendor.com",
      address: "132, Tic St, Wingston, New York 12401"
    });
  };

  return (
    <div className="modal-overlay">
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        
        .login-card {
          background: white;
          width: 100%;
          max-width: 400px;
          border-radius: 24px;
          padding: 40px;
          position: relative;
          box-shadow: 0 25px 50px rgba(0,0,0,0.2);
          animation: slideUp 0.4s ease-out;
        }
        @keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        .close-btn {
          position: absolute;
          top: 20px; right: 20px;
          background: none; border: none;
          cursor: pointer; color: #9CA3AF;
          transition: color 0.2s;
        }
        .close-btn:hover { color: #111827; }

        .login-header { text-align: center; margin-bottom: 30px; }
        .login-header h2 { font-size: 1.8rem; font-weight: 800; color: #111827; margin-bottom: 8px; }
        .login-header p { color: #6B7280; font-size: 0.9rem; }

        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; font-size: 0.85rem; font-weight: 700; color: #374151; margin-bottom: 8px; }
        
        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-wrapper input {
          width: 100%;
          padding: 12px 12px 12px 45px;
          border: 1px solid #E5E7EB;
          border-radius: 12px;
          outline: none;
          font-family: inherit;
          transition: border-color 0.2s;
        }
        .input-wrapper input:focus { border-color: #5D5FEF; }
        .input-icon { position: absolute; left: 15px; color: #9CA3AF; }

        .btn-submit {
          width: 100%;
          background: #FF6B35;
          color: white;
          border: none;
          padding: 14px;
          border-radius: 12px;
          font-weight: 800;
          font-size: 1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: transform 0.2s, background 0.2s;
          margin-top: 10px;
        }
        .btn-submit:hover { background: #e85a24; transform: translateY(-2px); }
      `}</style>

      <div className="login-card">
        <button className="close-btn" onClick={onClose}><X size={24} /></button>
        
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Login to explore our premium packages</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={18} />
              <input 
                type="email" 
                placeholder="info@tripvendor.com" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={18} />
              <input 
                type="password" 
                placeholder="••••••••" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn-submit">
            <LogIn size={20} />
            Login Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
