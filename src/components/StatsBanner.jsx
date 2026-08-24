export default function StatsBanner() {
  return (
    <section className="bg-blue-600/10 border-y border-blue-500/20 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <p className="text-3xl md:text-4xl font-extrabold text-blue-400">50+</p>
          <p className="text-slate-400 text-xs font-medium mt-1">Bridges Cataloged</p>
        </div>
        <div>
          <p className="text-3xl md:text-4xl font-extrabold text-blue-400">30+</p>
          <p className="text-slate-400 text-xs font-medium mt-1">Countries Represented</p>
        </div>
        <div>
          <p className="text-3xl md:text-4xl font-extrabold text-blue-400">10+</p>
          <p className="text-slate-400 text-xs font-medium mt-1">Structural Types</p>
        </div>
        <div>
          <p className="text-3xl md:text-4xl font-extrabold text-blue-400">100%</p>
          <p className="text-slate-400 text-xs font-medium mt-1">Curated Records</p>
        </div>
      </div>
    </section>
  );
}