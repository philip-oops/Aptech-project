// HeroCarousel displays the landing page background image carousel and glassmorphic elements.
export default function HeroCarousel({ carouselImages, currentSlide, setCurrentSlide, onExploreClick }) {
  // Fallback check to ensure current slide object exists
  const current = carouselImages[currentSlide] || carouselImages[0];

  return (
    <main className="relative flex-1 flex items-center justify-center min-h-[80vh] px-6 py-12 transition-all duration-500">
        
        {/* Dynamic Background Image */}
        <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-300"
            style={{ backgroundImage: `url(${current.url})` }}
        >
            {/* Dark overlay with slight backdrop blur for contrast */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
        </div>

        {/* Central Hero Text Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
            <h1 className="text-xl md:text-3xl font-extrabold tracking-tight text-white uppercase drop-shadow-lg mb-2">
            {current.title}
            </h1>
            <p className="text-sm md:text-base text-slate-200 max-w-xl mb-6 drop-shadow">
            {current.sub}
            </p>
            
            {/* Interactive Global Tour Button */}
            <button
            onClick={onExploreClick}
            className="bg-white text-slate-900 hover:bg-slate-200 font-bold px-6 py-2.5 rounded-full flex items-center gap-2.5 transition-transform hover:scale-105 shadow-2xl text-xs tracking-wider cursor-pointer"
            >
            <span>GLOBAL TOUR</span>
            <span className="bg-slate-900 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]">↗</span>
            </button>
        </div>

        {/* Floating Bottom Left Glassmorphic Badge */}
        <div className="absolute bottom-8 left-8 z-10 hidden md:flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-2xl max-w-xs shadow-2xl">
            <div className="flex -space-x-2.5">
            <img className="w-8 h-8 rounded-full border border-white/60 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200" alt="user" />
            <img className="w-8 h-8 rounded-full border border-white/60 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" alt="user" />
            <img className="w-8 h-8 rounded-full border border-white/60 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200" alt="user" />
            </div>
            <div>
            <div className="text-white font-bold text-xs flex items-center gap-1">
                <span className="text-blue-400 text-[10px]">▲</span> 12 Million+
            </div>
            <p className="text-[10px] text-slate-200 leading-tight">
                Curated architectural records from diverse bridge archives globally.
            </p>
            </div>
        </div>

        {/* Manual Carousel Navigation Arrows (Bottom Right) */}
        <div className="absolute bottom-8 right-8 z-10 flex items-center gap-2.5">
            <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 border border-white/30 backdrop-blur-md flex items-center justify-center text-white text-xs cursor-pointer transition"
            >
            ←
            </button>
            <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % carouselImages.length)}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 border border-white/30 backdrop-blur-md flex items-center justify-center text-white text-xs cursor-pointer transition"
            >
            →
            </button>
        </div>
    </main>
  );
}