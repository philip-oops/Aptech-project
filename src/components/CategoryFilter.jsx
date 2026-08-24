// import { useState } from 'react';

const categories = ['All', 'Iconic', 'Modern', 'Suspension', 'Historic', 'Cable-stayed', 'Pedestrian'];

export default function CategoryFilter({ activeFilter, setActiveFilter }) {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-12 pb-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {categories.map((cat) => {
          const isActive = activeFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </section>
  );
}