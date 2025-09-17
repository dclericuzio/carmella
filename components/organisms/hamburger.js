export default function DotsHamburger({
  open,
  onToggle,
  size = 28,
  openSpread = 0.16,
  closedSpread = 0.28,
  dot = 5
}) {
  const s = size;
  const d = dot;
  const r = s / 2;

  const corners = [
    { x: -1, y: -1 }, // TL
    { x:  1, y: -1 }, // TR
    { x: -1, y:  1 }, // BL
    { x:  1, y:  1 }, // BR
    ];

  const dist = (open ? openSpread : closedSpread) * s;

  return (
    <button
      aria-label="Toggle menu"
      onClick={onToggle}
      className="relative grid place-items-center active:scale-95 cursor-pointer"
      style={{ width: s, height: s }}
    >
      <div className="absolute inset-0">
        {corners.map((c, i) => (
          <span
            key={i}
            className="absolute block bg-black animation-effect"
            style={{
              width: d,
              height: d,
              left: r - d / 2,
              top: r - d / 2,
              transform: `translate(${c.x * dist}px, ${c.y * dist}px)`,
            }}
          />
        ))}

        {/* center dot */}
        <span
          className="absolute block bg-black animation-effect"
          style={{
            width: d,
            height: d,
            left: r - d / 2,
            top: r - d / 2,
            transform: `scale(${open ? 1 : 0})`,
            opacity: open ? 1 : 0
          }}
        />
      </div>
    </button>
  );
}
