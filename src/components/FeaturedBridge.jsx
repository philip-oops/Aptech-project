export default function FeaturedBridge() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 flex flex-col lg:flex-row items-center">
        
        {/* Banner Image */}
        <div className="lg:w-1/2 h-80 lg:h-100 w-full relative">
          <img
            src="/images/Millau%20Viaduct.jpg"
            alt="Millau Viaduct"
            className="w-full h-full object-cover"
          />
          <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
            Bridge of the Month
          </span>
        </div>

        {/* Content & Stats */}
        <div className="lg:w-1/2 p-8 lg:p-12">
          <h2 className="text-3xl font-extrabold text-white mb-3">Millau Viaduct</h2>
          <p className="text-blue-400 text-sm font-medium mb-4">Tarn Valley, France • Cable-Stayed</p>
          <p className="text-slate-400 text-xs leading-relaxed mb-8">
            The tallest bridge in the world, standing higher than the Eiffel Tower. A masterpiece of cable-stayed engineering structural elegance crossing the Tarn gorge.
          </p>

          <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6">
            <div>
              <p className="text-slate-500 text-[10px] uppercase font-semibold">Max Height</p>
              <p className="text-xl font-extrabold text-white">343m</p>
            </div>
            <div>
              <p className="text-slate-500 text-[10px] uppercase font-semibold">Total Length</p>
              <p className="text-xl font-extrabold text-white">2,460m</p>
            </div>
            <div>
              <p className="text-slate-500 text-[10px] uppercase font-semibold">Completed</p>
              <p className="text-xl font-extrabold text-white">2004</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}