import { useState } from 'react';

const categories = ['Iconic', 'Modern', 'Suspension', 'Historic', 'Cable-stayed', 'Pedestrian'];

export default function Header({ activeCategory, setActiveCategory, isGlobalTour }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    setIsMobileMenuOpen(false);
    const gridElement = document.getElementById('bridge-grid');
    if (gridElement) {
      gridElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="absolute top-0 left-0 w-full z-40 px-6 py-6 bg-transparent text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 text-xl font-extrabold tracking-wider shrink-0 cursor-pointer"
        >
          <span className="text-2xl">🌉</span> BRIDGIFY
        </button>

        {/* Hide all category options if on Global Tour */}
        {isGlobalTour ? (
          <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-xs font-semibold text-blue-300">Global Tour Active</span>
          </div>
        ) : (
          <>
            {/* Desktop Category Nav Links */}
            <nav className="hidden md:flex flex-wrap justify-center items-center gap-2 md:gap-3 text-xs font-medium">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`px-4 py-1.5 rounded-full transition cursor-pointer backdrop-blur-md ${
                    activeCategory === cat
                      ? 'bg-blue-600 text-white font-semibold shadow-lg shadow-blue-500/30'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </nav>

            {/* Mobile Hamburger Button */}
            <button
              className="md:hidden p-2 text-slate-200 hover:text-white transition cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </>
        )}

      </div>

      {/* Mobile Glassmorphism Menu Dropdown */}
      {!isGlobalTour && isMobileMenuOpen && (
        <div className="md:hidden mt-4 bg-slate-950/90 border border-white/10 rounded-2xl p-4 flex flex-col gap-2 backdrop-blur-xl shadow-2xl animate-slide-in-right">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium transition ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}