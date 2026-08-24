import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribed(true);
    setEmail('');

    // Revert back to original state after 3 seconds
    setTimeout(() => {
      setIsSubscribed(false);
    }, 3000);
  };

  // Smooth scroll handler
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
        
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 font-bold text-white text-lg mb-3">
            <span>🌉</span> BRIDGIFY
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Curating world architectural wonders, bridge structures, and structural engineering projects globally.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2 text-xs">
          <p className="font-semibold text-white mb-1">Quick Navigation</p>
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, 'hero')}
            className="hover:text-white transition cursor-pointer"
          >
            Home
          </a>
          <a
            href="#bridge-grid"
            onClick={(e) => scrollToSection(e, 'bridge-grid')}
            className="hover:text-white transition cursor-pointer"
          >
            Bridge Catalog
          </a>
          <a
            href="#engineering-insights"
            onClick={(e) => scrollToSection(e, 'engineering-insights')}
            className="hover:text-white transition cursor-pointer"
          >
            Engineering Insights
          </a>
        </div>

        {/* Newsletter Quick Bar */}
        <div>
          <p className="font-semibold text-white text-xs mb-2">Subscribe to Architecture Highlights</p>
          <form onSubmit={handleSubscribe} className="flex items-center gap-2">
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubscribed}
              className="bg-slate-900 border border-slate-800 text-white text-xs rounded-full px-4 py-2.5 focus:outline-none focus:border-blue-500 flex-1 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isSubscribed}
              className={`text-xs px-4 py-2.5 rounded-full font-semibold transition-all duration-300 cursor-pointer shadow-md ${
                isSubscribed
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white scale-95'
                  : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
            >
              {isSubscribed ? 'Subscribed ✓' : 'Join'}
            </button>
          </form>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Bridgify. Built with React & Tailwind.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#privacy" className="hover:text-slate-400">Privacy</a>
          <a href="#terms" className="hover:text-slate-400">Terms</a>
        </div>
      </div>
    </footer>
  );
}