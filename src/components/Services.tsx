export default function Services() {
  const services = [
    {
      title: "E-Commerce",
      subtitle: "Clean white background assets",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
      badge: "Amazon/Flipkart",
      shape: "rounded-t-full",
      offset: "",
    },
    {
      title: "Creative Styling",
      subtitle: "Instagram & Ad Campaigns",
      image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=600",
      badge: "Social Media",
      shape: "arch-mask shadow-xl",
      offset: "mt-12 md:mt-0",
    },
    {
      title: "Watch & Jewelry",
      subtitle: "Macro & Detailed Work",
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=600",
      badge: "High-End",
      shape: "rounded-b-full",
      offset: "",
    },
  ];

  return (
    <section className="bg-[#fcf6e8] pb-24" id="services">
      <div className="px-6 md:px-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1920px] mx-auto">
        {services.map((s) => (
          <div key={s.title} className={`group cursor-pointer ${s.offset}`}>
            <div className={`overflow-hidden mb-6 relative ${s.shape}`}>
              <img
                src={s.image}
                alt={s.title}
                className="w-full aspect-[4/5] object-cover group-hover:scale-110 transition duration-700"
              />
              <div className="absolute bottom-4 left-4 bg-white px-3 py-1 text-xs font-bold tracking-widest uppercase text-[#1c3b36]">
                {s.badge}
              </div>
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-[#1c3b36]">{s.title}</h3>
            <p className="text-sm text-gray-500 mt-2">{s.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}