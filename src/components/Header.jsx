// Header.jsx
import { useState } from 'react';

export default function Header({ user, onOpenAuth, onLogout }) {
  // Local state to toggle the expanded name tag
  const [isExpanded, setIsExpanded] = useState(false);

  // Extract user identifier safely
  const displayName =
    user?.name ||
    user?.username ||
    user?.email?.split('@')[0] ||
    (typeof user === 'string' ? user : '');

  const initialLetter = displayName.trim().charAt(0).toUpperCase() || '?';

  return (
    <header className="absolute top-0 left-0 right-0 z-40 bg-linear-to-b from-slate-950/80 via-slate-950/40 to-transparent border-white/10 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2 font-extrabold text-white text-xl tracking-wider cursor-pointer">
        <span>🌉</span> BRIDGIFY
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 p-1.5 rounded-full backdrop-blur-md transition-all duration-300">
            {/* Clickable Avatar Badge */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              title="Click to toggle name"
              className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center uppercase shadow-md transition active:scale-90 cursor-pointer shrink-0"
            >
              {initialLetter}
            </button>

            {/* Expandable Name Tag Container */}
            <div
              className={`flex items-center overflow-hidden transition-all duration-300 ease-in-out ${
                isExpanded ? 'max-w-48 opacity-100 pr-1' : 'max-w-0 opacity-0'
              }`}
            >
              <span className="text-xs font-semibold text-slate-200 whitespace-nowrap px-1">
                {displayName}
              </span>
            </div>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="text-xs font-semibold text-white bg-red-600/80 hover:bg-red-500 border border-red-500/30 px-3.5 py-1.5 rounded-full transition active:scale-95 cursor-pointer"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onOpenAuth('login')}
              className="bg-white/10 hover:bg-[#fdfbf7] text-white hover:text-slate-900 border border-white/20 text-xs font-semibold px-4 py-2 rounded-xl backdrop-blur-md transition-all duration-300 ease-out active:scale-90 cursor-pointer shadow-lg"
            >
              Log In
            </button>

            <button
              onClick={() => onOpenAuth('signup')}
              className="bg-white/15 hover:bg-[#fdfbf7] text-white hover:text-slate-900 border border-white/30 text-xs font-bold px-4 py-2 rounded-xl backdrop-blur-md transition-all duration-300 ease-out active:scale-90 cursor-pointer shadow-lg"
            >
              Sign Up
            </button>
          </div>
        )}
      </div>
    </header>
  );
}