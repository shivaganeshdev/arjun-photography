export default function MarqueeStrip({ variant = "light" }: { variant?: "light" | "dark" }) {
  const items = variant === "light"
    ? ["Macro Details", "Set Design", "Food & Beverage", "Luxury Goods"]
    : ["Concept Development", "Set Design", "Styling", "Retouching", "Stop Motion"];

  const iconClass = variant === "light" ? "text-[#ff5722]" : "text-[#1c3b36]";
  const separator = variant === "light" ? "◆" : "●";

  return (
    <div
      className={`py-4 border-y ${
        variant === "light"
          ? "bg-[#fcf6e8] border-black/10 text-gray-800"
          : "border-black/10 text-gray-800 bg-[#fcf6e8]"
      } marquee-container flex items-center`}
    >
      <div className="marquee-content font-[family-name:var(--font-playfair)] text-lg tracking-wider uppercase flex items-center gap-8">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span>{item}</span>
            <span className={`text-xs ${iconClass}`}>{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}