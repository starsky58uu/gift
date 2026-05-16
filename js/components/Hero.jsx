/* ============================================================
   HERO — masonry photo wall with cursor spotlight.
   On touch / no-hover devices the spotlight becomes a gentle
   vignette so photos stay visible.
   ============================================================ */
function Hero() {
  const wallRef = useRef(null);
  const spotRef = useRef(null);
  const [hasMouse, setHasMouse] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(hover: none), (pointer: coarse)');
      setIsTouch(mq.matches);
      const handler = (e) => setIsTouch(e.matches);
      mq.addEventListener?.('change', handler);
      return () => mq.removeEventListener?.('change', handler);
    }
  }, []);

  useEffect(() => {
    if (isTouch) return;
    const el = wallRef.current;
    if (!el) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!hasMouse) setHasMouse(true);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => { setHasMouse(false); };
    const tick = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (spotRef.current) {
        spotRef.current.style.background =
          `radial-gradient(circle 520px at ${cx}px ${cy}px, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0.18) 45%, rgba(0,0,0,0.62) 85%)`;
      }
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        raf = requestAnimationFrame(tick);
      } else { raf = 0; }
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [hasMouse, isTouch]);

  return (
    <section ref={wallRef} className="relative min-h-[100svh] w-full overflow-hidden">
      {/* drifting fog backdrop */}
      <div className="absolute inset-0 drift opacity-40 pointer-events-none">
        <div className="absolute -inset-x-40 top-1/4 h-72 bg-gradient-to-r from-transparent via-gold/5 to-transparent blur-3xl" />
        <div className="absolute -inset-x-40 bottom-1/4 h-96 bg-gradient-to-r from-transparent via-crimson/10 to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-20 md:pt-24 pb-16 sm:pb-20 md:pb-32">
        <header className="text-center mb-8 sm:mb-14 md:mb-16 reveal">
          <div className="ornament-rule mb-5 sm:mb-8 max-w-xl mx-auto px-2">
            <span className="font-display text-[10px] sm:text-xs tracking-[0.4em] sm:tracking-[0.5em] uppercase whitespace-nowrap">A Tribute</span>
          </div>
          <h1 className="font-display font-semibold text-gold-light tracking-[0.06em] sm:tracking-[0.08em] leading-[1.05] flicker"
              style={{ fontSize: 'clamp(1.85rem, 7.5vw, 5.75rem)', textWrap: 'balance' }}>
            To Harry,
            <span className="block font-script text-gold mt-1 sm:mt-2 leading-none"
                  style={{ fontSize: 'clamp(2.75rem, 12vw, 9rem)' }}>
              my perfect Phantom
            </span>
          </h1>
          <p className="mt-5 sm:mt-8 text-parchment/60 italic font-serif text-[15px] sm:text-lg tracking-wide max-w-2xl mx-auto px-2"
             style={{ textWrap: 'pretty' }}>
            A curtain call, kept forever — photographs from the night the music of the night truly came alive.
          </p>
          <div className="mt-7 sm:mt-10 flex items-center justify-center text-gold/70">
            <Flourish className="w-36 sm:w-56 h-6" />
          </div>
        </header>

        {/* CURTAIN CALL GRID — 5 portraits (2:3) + 4 landscapes (4:3).
            Mobile: 2-col flow, landscapes span full row.
            Desktop (md+): 4-col, landscapes span 2, final portrait centered. */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
          <div className="col-span-2 md:col-span-2">                                <PhotoPlate src="images/photos/curtain-call-1.jpg" label="Curtain Call I"    ar="4/3" tone="gold"    /></div>
          <div>                                                                     <PhotoPlate src="images/photos/curtain-call-2.jpg" label="Curtain Call II"   ar="2/3" tone="crimson" /></div>
          <div>                                                                     <PhotoPlate src="images/photos/curtain-call-3.jpg" label="Curtain Call III"  ar="2/3" tone="gold"    /></div>

          <div>                                                                     <PhotoPlate src="images/photos/curtain-call-4.jpg" label="Curtain Call IV"   ar="2/3" tone="cool"    /></div>
          <div>                                                                     <PhotoPlate src="images/photos/curtain-call-5.jpg" label="Curtain Call V"    ar="2/3" tone="gold"    /></div>
          <div className="col-span-2 md:col-span-2">                                <PhotoPlate src="images/photos/curtain-call-6.jpg" label="Curtain Call VI"   ar="4/3" tone="crimson" /></div>

          <div className="col-span-2 md:col-span-2">                                <PhotoPlate src="images/photos/curtain-call-7.jpg" label="Curtain Call VII"  ar="4/3" tone="gold"    /></div>
          <div className="col-span-2 md:col-span-2">                                <PhotoPlate src="images/photos/curtain-call-8.jpg" label="Curtain Call VIII" ar="4/3" tone="cool"    /></div>

          {/* Finale portrait — on mobile shows at 70% width centered so it doesn't dominate the screen */}
          <div className="col-span-2 md:col-span-2 md:col-start-2 mx-auto w-[70%] md:w-full"><PhotoPlate src="images/photos/curtain-call-9.jpg" label="Curtain Call IX"   ar="2/3" tone="gold"    /></div>
        </div>

        <p className="mt-8 sm:mt-10 text-center font-serif italic text-parchment/40 text-xs sm:text-sm tracking-wider px-4">
          {isTouch
            ? '✦ scroll gently — the curtain has risen ✦'
            : '✦ move your cursor through the darkness to find the light ✦'}
        </p>
      </div>

      {/* Spotlight / vignette overlay */}
      <div
        ref={spotRef}
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: isTouch
            ? 'radial-gradient(ellipse 90% 70% at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0.55) 100%)'
            : 'rgba(0,0,0,0.55)',
          opacity: isTouch ? 1 : (hasMouse ? 1 : 0.4),
          mixBlendMode: 'multiply',
        }}
      />

      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
    </section>
  );
}
