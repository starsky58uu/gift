/* ============================================================
   FAN ART — Fog / mirror reveal via canvas wipe.
   The canvas sits on top of the artwork; the user drags their
   cursor or finger to "wipe" the fog away with a destination-out
   brush. A "restore the fog" button repaints the canvas.
   ============================================================ */
function FanArtSpotlight() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const lastRef = useRef(null);
  const [wiped, setWiped] = useState(false);

  const paintFog = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // base dark fog
    const grd = ctx.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, 'rgba(20,16,24,0.95)');
    grd.addColorStop(1, 'rgba(8,7,10,0.97)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, w, h);

    // turbulent smoky overlay
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = 60 + Math.random() * 180;
      const a = 0.04 + Math.random() * 0.09;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(200,190,210,${a})`);
      g.addColorStop(1, 'rgba(200,190,210,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    // gold whisper
    for (let i = 0; i < 12; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = 140 + Math.random() * 220;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(201,169,97,0.08)');
      g.addColorStop(1, 'rgba(201,169,97,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
  }, []);

  const sizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const r = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    canvas.style.width = r.width + 'px';
    canvas.style.height = r.height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintFog();
  }, [paintFog]);

  useEffect(() => {
    sizeCanvas();
    const ro = new ResizeObserver(sizeCanvas);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [sizeCanvas]);

  const wipeAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    const x = clientX - r.left;
    const y = clientY - r.top;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';

    const last = lastRef.current;
    if (last) {
      const steps = Math.ceil(Math.hypot(x - last.x, y - last.y) / 6);
      for (let i = 0; i <= steps; i++) {
        const t = steps ? i / steps : 1;
        const px = last.x + (x - last.x) * t;
        const py = last.y + (y - last.y) * t;
        const grd = ctx.createRadialGradient(px, py, 0, px, py, 90);
        grd.addColorStop(0, 'rgba(0,0,0,1)');
        grd.addColorStop(0.55, 'rgba(0,0,0,0.85)');
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(px, py, 90, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      const grd = ctx.createRadialGradient(x, y, 0, x, y, 90);
      grd.addColorStop(0, 'rgba(0,0,0,1)');
      grd.addColorStop(0.55, 'rgba(0,0,0,0.85)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(x, y, 90, 0, Math.PI * 2);
      ctx.fill();
    }
    lastRef.current = { x, y };
    if (!wiped) setWiped(true);
  };

  const onMove = (e) => {
    if (e.touches && e.touches[0]) {
      e.preventDefault();
      wipeAt(e.touches[0].clientX, e.touches[0].clientY);
    } else {
      wipeAt(e.clientX, e.clientY);
    }
  };
  const onLeave = () => { lastRef.current = null; };

  const restoreFog = () => {
    lastRef.current = null;
    paintFog();
    setWiped(false);
  };

  return (
    <section className="relative py-12 sm:py-24 md:py-28 px-3 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -inset-x-20 top-0 h-40 bg-gradient-to-b from-ink-950 to-transparent" />
        <div className="absolute -inset-x-20 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
        <div className="ornament-rule mb-4 sm:mb-6">
          <span className="font-display text-[10px] tracking-[0.35em] sm:tracking-[0.5em] uppercase whitespace-nowrap">Fan Art</span>
        </div>
        <h2 className="font-display text-gold-light text-xl sm:text-3xl md:text-4xl tracking-[0.2em] sm:tracking-widest">
          Behind the Mirror
        </h2>
        <p className="mt-3 sm:mt-4 font-serif italic text-parchment/55 text-[13px] sm:text-base max-w-xl mx-auto px-3" style={{ textWrap: 'pretty' }}>
          {wiped
            ? "— keep wiping the glass; the more you reveal, the closer he comes —"
            : "The glass is fogged. Drag your finger across it to see what lies beneath."}
        </p>
      </div>

      <div className="relative mx-auto" style={{ maxWidth: 820 }}>
        <ArtFrame>
          <div ref={wrapRef} className="relative w-full bg-black" style={{ aspectRatio: '4 / 5' }}>
            <img
              src="images/fan-art.jpg"
              alt="The Angel of Music — fan art by Bee"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full fog-canvas select-none"
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              onTouchStart={onMove}
              onTouchMove={onMove}
              onTouchEnd={onLeave}
            />

            <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-700 ${wiped ? 'opacity-0' : 'opacity-100'}`}>
              <div className="text-center px-4">
                <div className="font-script text-gold-light text-4xl sm:text-5xl md:text-6xl drop-shadow-[0_0_20px_rgba(0,0,0,0.8)]">wipe the mirror</div>
                <div className="mt-2 font-display tracking-[0.4em] sm:tracking-[0.5em] text-[10px] sm:text-xs text-gold/60">✦ &nbsp; DRAG &nbsp; ✦</div>
              </div>
            </div>
          </div>
        </ArtFrame>

        <figcaption className="mt-5 sm:mt-8 text-center">
          <p className="font-script text-gold-light text-3xl sm:text-4xl">"The Angel of Music"</p>
          <p className="mt-2 font-serif italic text-parchment/55 text-[13px] sm:text-base px-4" style={{ textWrap: 'pretty' }}>
            drawn for Harry, with love · Bee, 2026
          </p>
          <button
            onClick={restoreFog}
            className="mt-5 sm:mt-6 inline-flex items-center gap-2 font-display text-[10px] sm:text-[11px] tracking-[0.35em] sm:tracking-[0.4em] uppercase text-gold/70 hover:text-gold-light active:text-gold-light border border-gold/30 hover:border-gold/60 active:border-gold/60 px-5 py-2.5 sm:py-2 transition-colors"
          >
            ✦ &nbsp; restore the fog &nbsp; ✦
          </button>
        </figcaption>
      </div>
    </section>
  );
}

function ArtFrame({ children }) {
  return (
    <div className="relative p-3 sm:p-4"
         style={{
           background:
             'linear-gradient(135deg, #6b5526 0%, #c9a961 18%, #6b5526 35%, #3a2e15 55%, #c9a961 78%, #6b5526 100%)',
           boxShadow:
             '0 50px 120px -30px rgba(0,0,0,0.95), 0 0 0 1px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,220,160,0.25)',
         }}>
      <div className="relative p-3 sm:p-4"
           style={{
             background: 'linear-gradient(135deg, #2a2118 0%, #100b08 100%)',
             boxShadow: 'inset 0 0 0 1px rgba(201,169,97,0.45), inset 0 0 30px rgba(0,0,0,0.7)',
           }}>
        <div className="relative">
          {children}
          <div className="absolute inset-0 pointer-events-none"
               style={{ boxShadow: 'inset 0 0 0 1px rgba(201,169,97,0.6)' }} />
        </div>
      </div>
      {[
        'top-1 left-1', 'top-1 right-1', 'bottom-1 left-1', 'bottom-1 right-1'
      ].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-6 h-6 text-ink-950/70`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 2 L10 2 L10 4 L4 4 L4 10 L2 10 Z" fill="currentColor" transform={
            i === 0 ? '' :
            i === 1 ? 'translate(24 0) scale(-1 1)' :
            i === 2 ? 'translate(0 24) scale(1 -1)' :
                      'translate(24 24) scale(-1 -1)'
          } />
        </svg>
      ))}
    </div>
  );
}

function ArtPlaceholder() {
  return (
    <div className="absolute inset-0">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="art-bg" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#241a1e" />
            <stop offset="100%" stopColor="#08070a" />
          </radialGradient>
          <pattern id="art-stripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#c9a961" strokeOpacity="0.05" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="500" fill="url(#art-bg)" />
        <rect width="400" height="500" fill="url(#art-stripe)" />
        <ellipse cx="200" cy="200" rx="85" ry="105" fill="#1a1218" />
        <ellipse cx="200" cy="200" rx="60" ry="78" fill="#0e0a0e" />
        <rect x="120" y="290" width="160" height="220" fill="#13090c" />
        <rect x="120" y="290" width="160" height="220" fill="url(#art-stripe)" />
      </svg>
      <div className="absolute inset-0 flex items-end justify-center pb-10">
        <div className="text-center">
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold/40">replace src with your artwork</div>
          <div className="font-display text-gold/60 text-sm mt-1 tracking-widest">fan art · placeholder</div>
        </div>
      </div>
    </div>
  );
}
