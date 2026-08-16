export default function Portfolio() {
  return (
    <section className="bg-[#1c3b36] py-32 px-6 md:px-16 relative" id="portfolio">
      <div className="max-w-[1920px] mx-auto">
        <div className="text-center mb-16 relative z-10">
          <p className="font-[family-name:var(--font-playfair)] italic text-white/40 text-2xl mb-2">01</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl text-white">
            Visuals that Convert
          </h2>
          <div className="mt-4 flex justify-center">
            <div className="w-px h-16 bg-white/20" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 items-end">
          {/* Item 1: Skincare */}
          <div className="relative group">
            <img
              src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=600"
              alt="Luxury Serum"
              className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition duration-500 rounded-lg"
            />
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#ff5722]" />
            <div className="mt-4 text-center">
              <p className="text-xs uppercase tracking-widest text-white/60">Skincare</p>
              <h3 className="text-white font-[family-name:var(--font-playfair)] text-xl">Kama Ayurveda</h3>
            </div>
          </div>

          {/* Item 2: Technology (Circle) */}
          <div className="relative md:-mb-16">
            <div className="w-full aspect-square rounded-full overflow-hidden border-4 border-white/10 mb-4 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600"
                alt="Headphones"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-center text-white/60 text-sm font-[family-name:var(--font-playfair)] italic">
              &ldquo;Details make the difference between good and exceptional&rdquo;
            </p>
          </div>

          {/* Item 3: Beverage */}
          <div className="relative group">
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#eec643] z-0 rounded-tr-3xl" />
            <img
              src="https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&q=80&w=600"
              alt="Beverage Splash"
              className="w-full aspect-[3/4] object-cover relative z-10 group-hover:scale-105 transition duration-500 rounded-lg"
            />
            <div className="mt-4 text-center">
              <p className="text-xs uppercase tracking-widest text-white/60">Beverage</p>
              <h3 className="text-white font-[family-name:var(--font-playfair)] text-xl">Raw Pressery</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}