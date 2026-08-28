// App.jsx
import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import BridgeGrid from './components/BridgeGrid';
import FeaturedBridge from './components/FeaturedBridge';
import EngineeringInsights from './components/EngineeringInsights';
import StatsBanner from './components/StatsBanner';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

import { carouselImages } from './data/carouselData';
import initialBridges from './data/bridges.json';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState('Iconic');
  const [isGlobalTour, setIsGlobalTour] = useState(false);

  // Auth State
  const [user, setUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  const [bridges, setBridges] = useState(() => {
    const saved = localStorage.getItem('bridgify_bridges');
    return saved ? JSON.parse(saved) : initialBridges;
  });

  useEffect(() => {
    localStorage.setItem('bridgify_bridges', JSON.stringify(bridges));
  }, [bridges]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenAuth = (mode = 'login') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsGlobalTour(true); // Redirect directly off landing page onto Global Tour
  };

  const handleLogout = () => {
    setUser(null);
    setIsGlobalTour(false);
  };

  const handleGlobalTourRequest = () => {
    if (!user) {
      handleOpenAuth('login');
    } else {
      setIsGlobalTour(true);
    }
  };

  const handleAddBridge = (newBridge) => {
    if (!user) return handleOpenAuth('login');
    const bridgeWithId = { ...newBridge, id: Date.now().toString() };
    setBridges((prev) => [bridgeWithId, ...prev]);
  };

  const handleUpdateBridge = (updatedBridge) => {
    if (!user) return handleOpenAuth('login');
    setBridges((prev) =>
      prev.map((b) => (b.id === updatedBridge.id ? updatedBridge : b))
    );
  };

  const handleDeleteBridge = (id) => {
    if (!user) return handleOpenAuth('login');
    setBridges((prev) => prev.filter((b) => b.id !== id));
  };

  const filteredBridges = isGlobalTour
    ? bridges
    : bridges.filter((b) => b.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col justify-between relative overflow-x-hidden">
      <Header
        user={user}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
      />

      <main id="hero">
        {!isGlobalTour && (
          <HeroCarousel
            carouselImages={carouselImages}
            currentSlide={currentSlide}
            setCurrentSlide={setCurrentSlide}
            onExploreClick={handleGlobalTourRequest}
          />
        )}

        {isGlobalTour && (
          <div className="pt-24 pb-4 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10">
            <div>
              <h1 className="text-2xl md:text-xl font-bold text-white tracking-wide">Tour Around The World</h1>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Viewing complete global catalog ({bridges.length} bridge structures)
              </p>
            </div>
            <button
              onClick={() => setIsGlobalTour(false)}
              className="bg-white/10 hover:bg-[#fdfbf7] hover:text-slate-900 text-white text-xs px-4 py-2 rounded-xl border border-white/20 backdrop-blur-md transition-all duration-300 active:scale-90 cursor-pointer"
            >
              ← Back to Categories
            </button>
          </div>
        )}

        <BridgeGrid
          user={user}
          bridges={filteredBridges}
          activeCategory={isGlobalTour ? 'Tour Around The World' : activeCategory}
          setActiveCategory={(cat) => {
            setIsGlobalTour(false);
            setActiveCategory(cat);
          }}
          onAddBridge={handleAddBridge}
          onUpdateBridge={handleUpdateBridge}
          onDeleteBridge={handleDeleteBridge}
          onRequireAuth={() => handleOpenAuth('login')}
          isGlobalTour={isGlobalTour}
        />

        {!isGlobalTour && (
          <>
            <FeaturedBridge />
            <StatsBanner />
            <EngineeringInsights />
          </>
        )}
      </main>

      <Footer />

      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLoginSuccess}
      />
    </div>
  );
}