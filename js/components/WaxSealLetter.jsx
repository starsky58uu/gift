/* ============================================================
   LETTER — Wax-seal envelope that opens on click / tap.
   Composed of three pieces: WaxSealLetter (section shell),
   Envelope (closed state w/ top flap + clickable seal), Letter
   (the parchment text revealed once opened).
   ============================================================ */
function WaxSealLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="relative py-12 sm:py-24 md:py-28 px-3 sm:px-6 parchment-bg overflow-hidden">
      {/* corner ornaments (hidden on phones to save room) */}
      <div className="hidden sm:block absolute top-8 left-8 w-24 h-24 border-l border-t border-gold/25" />
      <div className="hidden sm:block absolute top-8 right-8 w-24 h-24 border-r border-t border-gold/25" />
      <div className="hidden sm:block absolute bottom-8 left-8 w-24 h-24 border-l border-b border-gold/25" />
      <div className="hidden sm:block absolute bottom-8 right-8 w-24 h-24 border-r border-b border-gold/25" />

      <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
        <div className="ornament-rule mb-4 sm:mb-6">
          <span className="font-display text-[10px] tracking-[0.35em] sm:tracking-[0.5em] uppercase whitespace-nowrap">A Letter</span>
        </div>
        <h2 className="font-display text-gold-light text-xl sm:text-3xl md:text-4xl tracking-[0.2em] sm:tracking-widest">
          Sealed With Devotion
        </h2>
        <p className="mt-3 sm:mt-4 font-serif italic text-parchment/50 text-[13px] sm:text-base px-4">
          {opened ? "— for your eyes, dear Phantom —" : "Tap the seal to break it open"}
        </p>
      </div>

      <div className="relative mx-auto" style={{ maxWidth: 760, perspective: 2400 }}>
        <Envelope opened={opened} onOpen={() => setOpened(true)} />
        <Letter opened={opened} />
      </div>
    </section>
  );
}

function Envelope({ opened, onOpen }) {
  return (
    <div
      className="mx-auto transition-all duration-1000 ease-out"
      style={{
        width: '100%',
        aspectRatio: '1.55 / 1',
        opacity: opened ? 0 : 1,
        transform: opened ? 'translateY(-30px) scale(0.97)' : 'translateY(0) scale(1)',
        pointerEvents: opened ? 'none' : 'auto',
        zIndex: 30,
        // when opened, drop out of layout flow so the letter can take the space
        position: opened ? 'absolute' : 'relative',
        top: opened ? 0 : 'auto',
        left: opened ? 0 : 'auto',
        right: opened ? 0 : 'auto',
      }}
    >
      {/* envelope body */}
      <div className="absolute inset-0 rounded-sm overflow-hidden shadow-2xl"
           style={{
             background: 'linear-gradient(160deg, #2a1f1a 0%, #1a120e 60%, #100a08 100%)',
             border: '1px solid rgba(201,169,97,0.25)',
             boxShadow: '0 30px 80px -20px rgba(0,0,0,0.85), inset 0 0 60px rgba(0,0,0,0.6)',
           }}>
        <div className="absolute top-5 left-6 font-display text-gold/40 text-xs tracking-[0.4em]">B ✦ H</div>
        <div className="absolute bottom-5 right-6 font-serif italic text-parchment/40 text-sm">Taipei, 2026</div>
        <svg className="absolute inset-0 w-full h-full opacity-[0.07]" aria-hidden="true">
          <defs>
            <pattern id="env-pat" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 11 Q5.5 0 11 11 T22 11" fill="none" stroke="#c9a961" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#env-pat)" />
        </svg>
        <div className="absolute inset-0 pointer-events-none"
             style={{
               background:
                 'linear-gradient(135deg, rgba(0,0,0,0.45) 0%, transparent 25%), linear-gradient(225deg, rgba(0,0,0,0.45) 0%, transparent 25%), linear-gradient(45deg, rgba(0,0,0,0.55) 0%, transparent 35%)',
             }} />
      </div>

      {/* TOP FLAP — folds up on open */}
      <div className="absolute inset-x-0 top-0 hinge-top transition-transform duration-[1200ms] ease-[cubic-bezier(.6,.05,.25,1)]"
           style={{
             height: '60%',
             transform: opened ? 'rotateX(-180deg)' : 'rotateX(0deg)',
             transformStyle: 'preserve-3d',
             zIndex: 25,
           }}>
        <div className="absolute inset-0"
             style={{
               clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
               background: 'linear-gradient(180deg, #2e2218 0%, #1d150f 100%)',
               border: '1px solid rgba(201,169,97,0.25)',
               boxShadow: 'inset 0 -20px 40px rgba(0,0,0,0.6)',
               backfaceVisibility: 'hidden',
             }} />
        <div className="absolute inset-0"
             style={{
               clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
               background: 'linear-gradient(180deg, #1a120c 0%, #0c0807 100%)',
               transform: 'rotateX(180deg)',
               backfaceVisibility: 'hidden',
             }} />
      </div>

      {/* WAX SEAL — clickable / tappable */}
      <button
        onClick={onOpen}
        aria-label="Break the wax seal to open the letter"
        className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-full"
        style={{
          width: 'min(40%, 220px)',
          minWidth: '120px',
          aspectRatio: '1/1',
        }}
      >
        <WaxSeal />
        <span className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap font-serif italic text-gold/60 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
          ✦ break the seal ✦
        </span>
      </button>
    </div>
  );
}

function WaxSeal() {
  return (
    <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-105 group-active:scale-95 cursor-pointer">
      <div className="absolute inset-[-6%] rounded-full blur-xl"
           style={{ background: 'radial-gradient(circle, rgba(122,15,26,0.55), transparent 60%)' }} />
      <div className="relative w-full h-full rounded-full seal-glow"
           style={{
             background:
               'radial-gradient(circle at 35% 30%, #b4202c 0%, #7a0f1a 40%, #4a0810 80%, #2a040a 100%)',
             border: '1px solid rgba(180,30,40,0.6)',
           }}>
        <div className="absolute inset-[8%] rounded-full"
             style={{
               border: '2px solid rgba(255,200,200,0.10)',
               boxShadow: 'inset 0 0 12px rgba(0,0,0,0.6)',
             }} />
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
          <g fill="none" stroke="rgba(20,4,8,0.85)" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="50" cy="50" r="22" stroke="rgba(255,200,200,0.18)" strokeWidth="1" />
            <path d="M50 28 L53 47 L72 50 L53 53 L50 72 L47 53 L28 50 L47 47 Z" fill="rgba(20,4,8,0.55)" stroke="rgba(255,210,210,0.22)" strokeWidth="0.8" />
          </g>
          <text x="50" y="58" textAnchor="middle"
                fontFamily="Cinzel, serif" fontWeight="700" fontSize="22"
                fill="rgba(255,210,210,0.25)"
                style={{ letterSpacing: '0.1em' }}>P</text>
        </svg>
        <div className="absolute top-[10%] left-[15%] w-[35%] h-[25%] rounded-full"
             style={{ background: 'radial-gradient(ellipse, rgba(255,210,210,0.22), transparent 70%)', filter: 'blur(4px)' }} />
      </div>
    </div>
  );
}

function Letter({ opened }) {
  return (
    <article
      className="relative mx-auto transition-all duration-[1400ms] ease-[cubic-bezier(.2,.7,.2,1)]"
      style={{
        width: '100%',
        opacity: opened ? 1 : 0,
        transform: opened ? 'translateY(0)' : 'translateY(35%)',
        position: opened ? 'relative' : 'absolute',
        top: opened ? 'auto' : 0,
        left: 0, right: 0,
        zIndex: 10,
        pointerEvents: opened ? 'auto' : 'none',
      }}
    >
      <div className="relative px-4 py-8 sm:px-14 sm:py-16 md:px-20 md:py-20 rounded-sm"
           style={{
             background:
               'linear-gradient(180deg, rgba(232,220,192,0.04) 0%, rgba(232,220,192,0.06) 100%), linear-gradient(180deg, #1c1721 0%, #14101a 100%)',
             border: '1px solid rgba(201,169,97,0.28)',
             boxShadow:
               '0 40px 100px -20px rgba(0,0,0,0.9), inset 0 0 80px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(232,220,192,0.04)',
           }}>
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none mix-blend-overlay"
             style={{
               backgroundImage:
                 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'><filter id=\'n\'><feTurbulence baseFrequency=\'0.7\'/></filter><rect width=\'200\' height=\'200\' filter=\'url(%23n)\' opacity=\'0.6\'/></svg>")',
             }} />

        <div className="absolute inset-4 sm:inset-6 pointer-events-none border border-gold/15 rounded-sm" />

        <div className="text-center mb-8 letter-flourish font-display text-xs">
          ✦ &nbsp; B &nbsp; ✦ &nbsp; H &nbsp; ✦
        </div>

        <p className="font-script text-gold-light text-[2.6rem] sm:text-5xl mb-5 sm:mb-8 leading-none">
          Dear Harry,
        </p>

        <div className="font-serif text-parchment/90 text-[15px] sm:text-lg md:text-xl leading-[1.75] sm:leading-[1.85] space-y-3.5 sm:space-y-5 tracking-wide" style={{ textWrap: 'pretty' }}>
          <p>I am a fan who attended the evening performance on May 12th!</p>
          <p>
            I've been deeply captivated by The Phantom of the Opera ever since I saw the movie version in my
            elementary school music class. Sadly, that happened to be the last time the production visited
            Taiwan before announcing an indefinite hiatus, which completely broke my heart. Last year,
            while watching Notre-Dame de Paris, a friend and I made a wish that if we could just see
            Phantom once in our lifetimes, we could die with no regrets. And miraculously, it actually
            came this year!
          </p>
          <p>
            Originally, I only had a ticket for April 22nd, but by a stroke of luck, a friend sold me a
            ticket for the Kaohsiung show. For both of those performances, I saw Samuel as the Phantom. I
            honestly thought I wouldn't get the chance to hear your portrayal. But then, while I was
            buying a Phantom Bear, I noticed some released tickets. Even though my budget was a bit tight,
            I just had to buy one. To my absolute surprise and joy, I got to hear your Phantom this time!
            I could hardly contain my excitement (though I made sure to keep it inside during the show).
          </p>
          <p>
            Both you and Samuel bring such different styles to the Phantom, and I love both
            interpretations! However, your voice just perfectly matches everything I ever imagined the
            Phantom to be. I had already watched the show at home countless times and seen two live
            performances, so I thought I wouldn't cry this time. But the moment I heard your voice, the
            tears just fell uncontrollably.
          </p>
          <p>
            I genuinely, deeply love your interpretation of the Phantom—it is absolutely my number one!
            After the show, I desperately wanted to see it again, but tickets are sold out, and I don't
            know when you'll be performing next Q_Q.
          </p>
          <p>
            This ticket was actually a birthday present to myself (my birthday is May 8th). Being able to
            hear your Phantom made me happier than words can possibly describe. It's been days, but my
            soul is still wandering the sewers of the Paris Opera House.
          </p>
          <p>
            Here is a digital card I made just for you! Since I can't be at the theater every day to see
            when you'll be performing, I decided to send it to you this way. All the artwork was drawn by
            me, and the photos were taken by me too! I truly hope you like it!
          </p>
          <p>Wishing you a wonderful rest of the tour!</p>
        </div>

        <div className="mt-7 sm:mt-10">
          <p className="font-serif italic text-parchment/70 text-[15px] sm:text-lg">Warmly,</p>
          <p className="font-script text-gold-light text-[3.25rem] sm:text-6xl md:text-7xl leading-none mt-1 sm:mt-2">Bee</p>
        </div>

        <div className="text-center mt-10 letter-flourish font-display text-xs">
          ✦ &nbsp;&nbsp; ✦ &nbsp;&nbsp; ✦
        </div>
      </div>
    </article>
  );
}
