import { useEffect, useMemo, useState } from 'react';

const PETAL_COLORS = [
  'radial-gradient(ellipse at 30% 30%, #fce4ec, #f48fb1)',
  'radial-gradient(ellipse at 30% 30%, #f8bbd0, #f06292)',
  'radial-gradient(ellipse at 30% 30%, #fce4ec, #ec407a)',
  'radial-gradient(ellipse at 30% 30%, #fff9c4, #ffe082)',
  'radial-gradient(ellipse at 30% 30%, #fce4ec, #e1a0b8)',
];

const QUOTES = [
  'Every love story is beautiful...',
  '...but ours is my favorite. 💕',
];

export default function Scene1Opening() {
  const [typedText, setTypedText] = useState('');

  const petals = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}vw`,
        animationDuration: `${Math.random() * 6 + 5}s`,
        animationDelay: `${Math.random() * 10}s`,
        background: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        width: `${Math.random() * 12 + 12}px`,
        height: `${Math.random() * 14 + 14}px`,
        opacity: Math.random() * 0.4 + 0.5,
      })),
    []
  );

  useEffect(() => {
    let qIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timerId;

    const typeLoop = () => {
      const current = QUOTES[qIdx];
      if (!isDeleting) {
        charIdx += 1;
        setTypedText(current.slice(0, charIdx));
        if (charIdx === current.length) {
          if (qIdx === QUOTES.length - 1) return;
          timerId = setTimeout(() => {
            isDeleting = true;
            typeLoop();
          }, 2000);
          return;
        }
      } else {
        charIdx -= 1;
        setTypedText(current.slice(0, charIdx));
        if (charIdx === 0) {
          isDeleting = false;
          qIdx = (qIdx + 1) % QUOTES.length;
        }
      }
      timerId = setTimeout(typeLoop, isDeleting ? 40 : 70);
    };

    const startTimer = setTimeout(typeLoop, 2200);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(timerId);
    };
  }, []);

  const handleScrollNext = () => {
    document.getElementById('scene-2')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="scene scene-1" id="scene-1">
      <div className="big-heart-bg" aria-hidden="true">
        ♡
      </div>

      <div className="petals-container" id="petalsContainer" aria-hidden="true">
        {petals.map((p) => (
          <div
            key={p.id}
            className="petal"
            style={{
              left: p.left,
              animationDuration: p.animationDuration,
              animationDelay: p.animationDelay,
              background: p.background,
              width: p.width,
              height: p.height,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      <div className="scene-1-content">
        <p className="opening-tagline reveal">A Love Story</p>
        <h1 className="opening-title reveal reveal-delay-1">
          Whispers
          <br />
          of Love
        </h1>
        <div className="typewriter-wrap">
          <p className="typewriter-text reveal reveal-delay-2">
            <span id="typedText">{typedText}</span>
            <span className="typed-cursor">|</span>
          </p>
        </div>
        <div
          className="scroll-hint reveal reveal-delay-3"
          role="button"
          tabIndex={0}
          onClick={handleScrollNext}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleScrollNext();
          }}
          aria-label="Scroll to begin the journey"
        >
          <p>Scroll to begin the journey</p>
          <div className="scroll-arrow" />
        </div>
      </div>
    </section>
  );
}
