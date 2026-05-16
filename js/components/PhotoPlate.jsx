/* ============================================================
   PHOTO PLATE — gilded frame around a real photo, OR a gothic
   SVG placeholder if `src` is not provided.

   Usage:
     <PhotoPlate src="images/photos/01-overture.jpg" label="Overture" ar="3/4.4" />
     <PhotoPlate label="Overture" ar="3/4.4" tone="gold" />   // placeholder
   ============================================================ */
function PhotoPlate({ src, label, ar = "3/4", tone = "gold", caption }) {
  const tones = {
    gold:    ["#2a2118", "#0d0a08", "#c9a961"],
    crimson: ["#2a1218", "#0d0608", "#a4202d"],
    cool:    ["#1a1822", "#08070c", "#7a8aa0"],
  };
  const [bg1, bg2, accent] = tones[tone] || tones.gold;

  return (
    <figure
      className="photo-plate group relative"
      style={{ aspectRatio: ar, borderRadius: "2px" }}
    >
      {src ? (
        <img
          src={src}
          alt={label}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <React.Fragment>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id={`g-${label}`} cx="50%" cy="40%" r="70%">
                <stop offset="0%" stopColor={bg1} />
                <stop offset="100%" stopColor={bg2} />
              </radialGradient>
              <pattern id={`p-${label}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="6" stroke={accent} strokeOpacity="0.05" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="300" height="400" fill={`url(#g-${label})`} />
            <rect width="300" height="400" fill={`url(#p-${label})`} />
            <circle cx="150" cy="155" r="95" fill={accent} fillOpacity="0.06" />
            <circle cx="150" cy="155" r="55" fill={accent} fillOpacity="0.05" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold/60">drop photo</div>
              <div className="font-display text-gold/80 text-sm mt-2 tracking-widest">{label}</div>
              {caption && <div className="font-serif italic text-parchment/40 text-xs mt-3">{caption}</div>}
            </div>
          </div>
        </React.Fragment>
      )}

      <span className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold/40 z-10" />
      <span className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold/40 z-10" />
      <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold/40 z-10" />
      <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold/40 z-10" />
    </figure>
  );
}
