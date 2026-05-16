/* ============================================================
   FOOTER — finale / sign-off
   ============================================================ */
function Footer() {
  return (
    <footer className="relative py-12 sm:py-20 px-4 sm:px-6 text-center">
      <div className="ornament-rule max-w-md mx-auto mb-4 sm:mb-6">
        <span className="font-display text-[10px] tracking-[0.35em] sm:tracking-[0.5em] uppercase whitespace-nowrap">Finale</span>
      </div>
      <p className="font-script text-gold-light text-4xl sm:text-5xl md:text-6xl">Bravo, Harry.</p>
      <p className="mt-3 sm:mt-4 font-serif italic text-parchment/50 text-[13px] sm:text-base max-w-xl mx-auto px-3" style={{ textWrap: 'pretty' }}>
        The music of the night will linger long after the chandelier has fallen silent.
      </p>
      <div className="mt-8 sm:mt-10 flex items-center justify-center text-gold/60">
        <Flourish className="w-40 sm:w-48 h-6" />
      </div>
      <p className="mt-6 font-mono text-[9px] sm:text-[10px] tracking-[0.35em] sm:tracking-[0.4em] uppercase text-parchment/30 px-2" style={{ wordBreak: 'keep-all' }}>
        a private tribute · bee · taipei · mmxxvi
      </p>
    </footer>
  );
}
