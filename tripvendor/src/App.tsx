
import React, { useState, useEffect } from 'react';
import TopBar from './components/TopBar.tsx';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import AboutSection from './components/AboutSection.tsx';
import DestinationsGrid from './components/DestinationsGrid.tsx';
import SpecialPackages from './components/SpecialPackages.tsx';
import PromoSection from './components/PromoSection.tsx';
import Testimonials from './components/Testimonials.tsx';
import GuidingTeam from './components/GuidingTeam.tsx';
import MobileAppSection from './components/MobileAppSection.tsx';
import FAQSection from './components/FAQSection.tsx';
import BlogSection from './components/BlogSection.tsx';
import Footer from './components/Footer.tsx';
import PackagesHero from './components/PackagesHero.tsx';
import LoginModal from './components/LoginModal.tsx';
import PackageFilterList from './components/PackagesFilterList.tsx';
import DestinationsHero from './components/DestinationsHero.tsx';
import DestinationsList from './components/DestinationsList.tsx';
import PackageDetailsHero from './components/PackageDetailsHero.tsx';
import PackageDetailsContent from './components/PackageDetailsContent.tsx';
import AboutUsHero from './components/AboutUsHero.tsx';
import PartnerLogos from './components/PartnerLogos.tsx';
import PlansHero from './components/PlansHero.tsx';
import PricingPlans from './components/PricingPlans.tsx';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'packages' | 'destinations' | 'package-details' | 'about' | 'plans'>('home');
  const [selectedDest, setSelectedDest] = useState<string>('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; address: string } | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('tripvendor_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const goToPackages = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    setCurrentPage('packages');
    window.scrollTo(0, 0);
  };

  const goToDestinations = () => {
    setCurrentPage('destinations');
    window.scrollTo(0, 0);
  };

  const goToHome = () => {
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  const goToAbout = () => {
    setCurrentPage('about');
    window.scrollTo(0, 0);
  };

  const goToPlans = () => {
    setCurrentPage('plans');
    window.scrollTo(0, 0);
  };

  const goToPackageDetails = (destName: string) => {
    setSelectedDest(destName);
    setCurrentPage('package-details');
    window.scrollTo(0, 0);
  };

  const handleLoginSuccess = (userData: any) => {
    setIsLoggedIn(true);
    setUser(userData);
    localStorage.setItem('tripvendor_user', JSON.stringify(userData));
    setShowLoginModal(false);
    setCurrentPage('packages');
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('tripvendor_user');
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  const handleLoginClick = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
    }
  };

  return (
    <div className="app-container">
      <style>{`
        .app-container {
          min-height: 100vh;
          width: 100%;
          background-color: #ffffff;
          display: flex;
          flex-direction: column;
        }
        
        section {
          width: 100%;
          position: relative;
          display: block;
          clear: both;
        }
      `}</style>
      
      <TopBar 
        isLoggedIn={isLoggedIn}
        userData={user || undefined}
      />
      <Navbar 
        onExploreClick={goToPackages} 
        onHomeClick={goToHome} 
        onDestinationsClick={goToDestinations}
        onAboutClick={goToAbout}
        isScrolledForce={currentPage !== 'home'}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        onLoginClick={handleLoginClick}
      />

      {currentPage === 'home' && (
        <>
          <Hero />
          <AboutSection />
          <DestinationsGrid />
          <SpecialPackages />
          <PromoSection />
          <Testimonials />
          <GuidingTeam />
          <MobileAppSection />
          <FAQSection />
          <BlogSection />
        </>
      )}

      {currentPage === 'packages' && (
        <>
          <PackagesHero />
          <PackageFilterList />
        </>
      )}

      {currentPage === 'destinations' && (
        <>
          <DestinationsHero />
          <DestinationsList onCardClick={goToPackageDetails} />
        </>
      )}

      {currentPage === 'package-details' && (
        <>
          <PackageDetailsHero />
          <PackageDetailsContent destinationName={selectedDest} />
        </>
      )}

      {currentPage === 'about' && (
        <>
          <AboutUsHero />
          <AboutSection />
          <PartnerLogos />
          <GuidingTeam />
          <MobileAppSection />
          <BlogSection />
        </>
      )}

      {currentPage === 'plans' && (
        <>
          <PlansHero />
          <PricingPlans />
        </>
      )}
      
      <Footer onPlansClick={goToPlans} />

      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default App;
