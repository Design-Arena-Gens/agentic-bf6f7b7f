const COLORS = [
  "#ffd1dc", // soft pink
  "#c6e2ff", // baby blue
  "#d6ffd9", // mint
  "#fff4c2", // pale gold
  "#ffe0b2", // peach
  "#e6d2ff", // lilac
];

export default function ChristmasLights() {
  const bulbs = new Array(28).fill(null).map((_, i) => i);
  return (
    <div className="lights" role="img" aria-label="Elegant animated Christmas string lights">
      <div className="wire" />
      {bulbs.map((i) => (
        <span
          key={i}
          className="bulb"
          style={{
            left: `${(i / bulbs.length) * 100}%`,
            animationDelay: `${(i % 6) * 0.35}s`,
            background: COLORS[i % COLORS.length],
            boxShadow: `0 0 12px 2px ${COLORS[i % COLORS.length]}`,
          }}
        />
      ))}
    </div>
  );
}
