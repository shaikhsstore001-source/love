import { useEffect, useRef, useState } from 'react';

const LOVE_QUOTES = [
  'Every moment with you is a petal in the garden of my heart.',
  'You are my today and all of my tomorrows.',
  'I love you more than yesterday, less than tomorrow.',
  'You are the reason I believe in love.',
  'In your arms I have found my home.',
  'You make my heart smile every single day.',
  'With you, every ordinary moment becomes extraordinary.',
  'You are my favorite hello and my hardest goodbye.',
];

const BURST_ICONS = ['🌸', '🌹', '💕', '✨', '🌺', '🌷', '❤️', '💖'];
const BG_ICONS = ['🌸', '🌹', '🌷', '💮', '🌺', '💐'];

export default function Scene3Garden() {
  const [currentQuoteIdx, setCurrentQuoteIdx] = useState(0);
  const [displayedQuote, setDisplayedQuote] = useState(LOVE_QUOTES[0]);
  const [bgPulse, setBgPulse] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [quoteTextStyle, setQuoteTextStyle] = useState({ opacity: 1, transform: 'translateY(0)' });
  const [ripples, setRipples] = useState([]);
  const [bgPetals, setBgPetals] = useState([]);

  const sceneRef = useRef(null);
  const btnRef = useRef(null);
  const activeTimersRef = useRef([]);

  const clearActiveTimers = () => {
    activeTimersRef.current.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    activeTimersRef.current = [];
  };

  useEffect(() => clearActiveTimers, []);

  const burstPetals = () => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const count = 20;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'petal-burst';
      p.textContent = BURST_ICONS[Math.floor(Math.random() * BURST_ICONS.length)];
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.fontSize = `${Math.random() * 14 + 14}px`;
      const angle = ((Math.PI * 2) / count) * i + (Math.random() - 0.5) * 0.4;
      const dist = Math.random() * 140 + 80;
      p.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      p.style.animationDuration = `${Math.random() * 0.4 + 0.8}s`;
      p.style.animationDelay = `${Math.random() * 0.1}s`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1250);
    }
  };

  const triggerBgRipple = () => {
    if (!sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const batchId = Date.now() + Math.random();
    const sizes = [180, 320, 500];
    const nextRipples = sizes.map((sz, idx) => ({
      id: `${batchId}-${idx}`,
      size: sz,
      left: cx,
      top: cy,
      delay: `${idx * 0.14}s`,
      borderColor:
        idx === 0
          ? 'rgba(244,63,94,0.6)'
          : idx === 1
          ? 'rgba(251,113,133,0.4)'
          : 'rgba(253,164,175,0.25)',
    }));
    setRipples((prev) => [...prev.slice(-6), ...nextRipples]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => !r.id.startsWith(`${batchId}-`)));
    }, 2000);
  };

  const spawnBgPetals = () => {
    const batchId = Date.now() + Math.random();
    const nextPetals = Array.from({ length: 14 }, (_, idx) => ({
      id: `${batchId}-${idx}`,
      icon: BG_ICONS[Math.floor(Math.random() * BG_ICONS.length)],
      left: `${Math.random() * 95 + 2.5}%`,
      fontSize: `${Math.random() * 20 + 18}px`,
      duration: `${Math.random() * 2.2 + 2.2}s`,
      delay: `${Math.random() * 0.5}s`,
    }));
    setBgPetals((prev) => [...prev.slice(-14), ...nextPetals]);
    setTimeout(() => {
      setBgPetals((prev) => prev.filter((p) => !p.id.startsWith(`${batchId}-`)));
    }, 5000);
  };

  const handlePickRose = () => {
    clearActiveTimers();

    const nextIdx = (currentQuoteIdx + 1) % LOVE_QUOTES.length;
    setCurrentQuoteIdx(nextIdx);
    setDisplayedQuote(LOVE_QUOTES[nextIdx]);

    burstPetals();
    triggerBgRipple();
    spawnBgPetals();

    setBgPulse(true);
    setTimeout(() => setBgPulse(false), 600);

    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 120);

    setIsSpinning(true);
    setTimeout(() => setIsSpinning(false), 450);

    setIsBouncing(true);
    setTimeout(() => setIsBouncing(false), 200);

    setQuoteTextStyle({
      opacity: 0,
      transform: 'translateY(10px)',
      transition: 'none',
    });

    const revealT = setTimeout(() => {
      setQuoteTextStyle({
        opacity: 1,
        transform: 'translateY(0)',
        transition: 'opacity 0.22s ease, transform 0.22s ease',
      });
    }, 20);
    activeTimersRef.current.push(revealT);
  };

  return (
    <section
      className={`scene scene-3 ${bgPulse ? 'bg-pulse' : ''}`}
      id="scene-3"
      ref={sceneRef}
    >
      <div className="scene3-ripple" id="scene3Ripple" aria-hidden="true">
        {ripples.map((r) => (
          <div
            key={r.id}
            className="ripple-circle"
            style={{
              width: `${r.size}px`,
              height: `${r.size}px`,
              left: `${r.left}px`,
              top: `${r.top}px`,
              animationDelay: r.delay,
              borderColor: r.borderColor,
            }}
          />
        ))}
      </div>

      <div className="scene3-bg-particles" id="scene3BgParticles" aria-hidden="true">
        {bgPetals.map((p) => (
          <div
            key={p.id}
            className="bg-petal"
            style={{
              left: p.left,
              bottom: '-40px',
              fontSize: p.fontSize,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          >
            {p.icon}
          </div>
        ))}
      </div>

      <div className="scene-3-content">
        <p className="section-label">Our Garden</p>
        <h2 className="section-title">Garden of Love</h2>
        <div
          className={`quote-card ${isFlashing ? 'is-flashing' : ''}`}
          id="quoteCard"
        >
          <div className="quote-inner">
            <span className="quote-mark">"</span>
            <p id="loveQuote" style={quoteTextStyle}>
              {displayedQuote}
            </p>
            <span className="quote-mark close-quote">"</span>
          </div>
          <div
            className={`quote-counter ${isBouncing ? 'is-bouncing' : ''}`}
            id="quoteCounter"
          >
            {currentQuoteIdx + 1} / {LOVE_QUOTES.length}
          </div>
        </div>
        <button
          type="button"
          className="btn-rose"
          id="pickRoseBtn"
          ref={btnRef}
          onClick={handlePickRose}
          aria-label="Pick a rose to reveal a quote"
        >
          <span className={`btn-icon ${isSpinning ? 'is-spinning' : ''}`}>🌹</span>
          <span>Pick a Rose</span>
        </button>
      </div>
    </section>
  );
}
