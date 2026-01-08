
import React, { useState, useEffect } from 'react';
import { Search, User, ChevronDown, MoveRight, LogOut, LogIn } from 'lucide-react';

interface NavbarProps {
  onExploreClick: () => void;
  onHomeClick: () => void;
  onDestinationsClick?: () => void;
  onAboutClick?: () => void;
  onLogout: () => void;
  onLoginClick: () => void;
  isLoggedIn: boolean;
  isScrolledForce?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onExploreClick, 
  onHomeClick, 
  onDestinationsClick,
  onAboutClick,
  onLogout, 
  onLoginClick,
  isLoggedIn, 
  isScrolledForce 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const effectiveScrolled = isScrolled || isScrolledForce;

  const navLinks = [
    { name: 'Home', onClick: onHomeClick },
    { name: 'Tours', href: '#' },
    { name: 'Destinations', onClick: onDestinationsClick },
    { name: 'Pages', href: '#', hasDropdown: true },
    { name: 'FAQ', href: '#' },
    { name: 'Contact', href: '#' },
    { name: 'About Us', onClick: onAboutClick },
  ];

  return (
    <nav className={`navbar ${effectiveScrolled ? 'navbar-scrolled' : ''}`}>
      <style>{`
        .navbar {
          position: fixed;
          top: 41px; /* Height of TopBar to avoid overlap */
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 25px 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          background-color: transparent;
        }
        .navbar-scrolled {
          top: 0; /* Move to absolute top when scrolled */
          background-color: white;
          padding: 15px 60px;
          box-shadow: 0 4px 25px rgba(0,0,0,0.1);
        }
        .logo {
          display: flex;
          align-items: center;
          font-size: 1.8rem;
          font-weight: 800;
          color: ${effectiveScrolled ? '#111827' : 'white'};
          letter-spacing: -1px;
          cursor: pointer;
          transition: color 0.3s;
          text-shadow: ${effectiveScrolled ? 'none' : '0 2px 4px rgba(0,0,0,0.2)'};
        }
        .logo span { color: #FF6B35; margin: 0 2px; }
        
        .nav-links-container {
          display: flex;
          gap: 25px;
        }
        .nav-link {
          color: ${effectiveScrolled ? '#4B5563' : 'white'};
          font-weight: 700;
          font-size: 1rem;
          display: flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: all 0.3s;
          text-decoration: none;
          text-shadow: ${effectiveScrolled ? 'none' : '0 1px 3px rgba(0,0,0,0.3)'};
        }
        .nav-link:hover { color: #FF6B35; }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .icon-btn {
          color: ${effectiveScrolled ? '#111827' : 'white'};
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 700;
          font-size: 0.9rem;
          transition: color 0.3s;
        }
        .icon-btn:hover { color: #FF6B35; }

        .btn-explore {
          background-color: #5D5FEF;
          color: white;
          padding: 12px 28px;
          border: none;
          border-radius: 99px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: transform 0.2s, background 0.2s;
          box-shadow: 0 4px 15px rgba(93, 95, 239, 0.3);
        }
        .btn-explore:hover { 
          background-color: #4a4cd9;
          transform: translateY(-2px);
        }

        .logout-btn {
          color: #EF4444;
        }

        @media (max-width: 1024px) {
          .nav-links-container { display: none; }
          .navbar { padding: 20px; top: 70px; } /* Adjust for mobile topbar height if needed */
          .navbar-scrolled { top: 0; padding: 15px 20px; }
        }
      `}</style>
      
      <div className="logo" onClick={onHomeClick}>
        Tri<span>p</span>vendor
      </div>

      <div className="nav-links-container">
        {navLinks.map((link) => (
          link.onClick ? (
             <div key={link.name} onClick={link.onClick} className="nav-link">
               {link.name}
             </div>
          ) : (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name} {link.hasDropdown && <ChevronDown size={14} />}
            </a>
          )
        ))}
      </div>

      <div className="nav-right">
        {isLoggedIn ? (
          <div className="icon-btn logout-btn" onClick={onLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </div>
        ) : (
          <div className="icon-btn" onClick={onLoginClick}>
            <LogIn size={20} />
            <span>Login</span>
          </div>
        )}
        <div className="icon-btn"><Search size={20} /></div>
        <button className="btn-explore" onClick={onExploreClick}>
          Explore More
          <MoveRight size={18} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
