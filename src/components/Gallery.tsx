export default function Gallery() {
  return (
    <section className="bg-[#fcf6e8] pb-24 px-6 md:px-16 relative" id="gallery">
      <div className="flex flex-col items-center text-center mb-16">
        <p className="text-[#ff5722] text-xs font-bold tracking-[0.2em] uppercase mb-4">
          Studio Highlights
        </p>
        <h2 className="font-[family-name:var(--font-playfair)] text-5xl text-[#1c3b36]">
          Frames that <br /> define the <br /> brand
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-[1920px] mx-auto">
        {/* Left Image */}
        <div className="md:col-span-3">
          <img
            src="https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=500"
            alt="Skin Serum"
            className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition duration-500 rounded-2xl shadow-lg"
          />
          <p className="text-xs uppercase tracking-widest mt-4 text-center text-gray-600">
            01. Geometric
          </p>
        </div>

        {/* Center CTA */}
        <div className="md:col-span-6 flex justify-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-[#1c3b36]/10 rounded-full animate-pulse" />
          <button className="bg-[#eec643] px-10 py-4 font-bold text-sm tracking-wider uppercase hover:bg-[#ff5722] hover:text-white transition shadow-lg z-10 rounded-sm text-[#1c3b36]">
            Load More Shots
          </button>
        </div>

        {/* Right Image */}
        <div className="md:col-span-3">
          <img
            src="https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=500"
            alt="Tech Gadget"
            className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition duration-500 rounded-2xl shadow-lg"
          />
          <p className="text-xs uppercase tracking-widest mt-4 text-center text-gray-600">
            02. Minimalist
          </p>
        </div>
      </div>
    </section>
  );
}