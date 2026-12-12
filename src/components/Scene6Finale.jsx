import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const CONFETTI_COLORS = [
  '#fb7185',
  '#fda4af',
  '#f43f5e',
  '#d4a574',
  '#fce4ec',
  '#f0d5a0',
  '#e879a2',
  '#fbbf24',
];

const POEM_LINES = [
  'In you, I found a love that feels like home,',
  'A gentle warmth that I have always known.',
  'Through every season, through the years ahead,',
  "I'll love you more with every word unsaid.",
];

const SIGNATURE_TEXT = '— Yours, forever & always 💕';

export default function Scene6Finale() {
  const [started, setStarted] = useState(false);
  const [poemLines, setPoemLines] = useState(['', '', '', '']);
  const [signature, setSignature] = useState('');
  const sceneRef = useRef(null);

  const confetti = useMemo(
    () =>
      Array.from({ length: 32 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}vw`,
        background: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        size: `${Math.random() * 8 + 6}px`,
        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
        animationDuration: `${Math.random() * 4 + 4}s`,
        animationDelay: `${Math.random() * 5}s`,
        cx: `${Math.random() * 100 - 50}px`,
      })),
    []
  );

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            setStarted(true);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let cancelled = false;
    const timeouts = [];
    const intervals = [];

    const startTimer = setTimeout(() => {
      let li = 0;
      const nextLine = () => {
        if (cancelled) return;
        if (li >= POEM_LINES.length) {
          const sigDelay = setTimeout(() => {
            if (cancelled) return;
            let si = 0;
            const sigIv = setInterval(() => {
              if (cancelled) {
                clearInterval(sigIv);
                return;
              }
              si += 2;
              setSignature(SIGNATURE_TEXT.slice(0, si));
              if (si >= SIGNATURE_TEXT.length) clearInterval(sigIv);
            }, 35);
            intervals.push(sigIv);
          }, 200);
          timeouts.push(sigDelay);
          return;
        }

        const lineIdx = li;
        let ci = 0;
        const iv = setInterval(() => {
          if (cancelled) {
            clearInterval(iv);
            return;
          }
          ci += 2;
          setPoemLines((prev) => {
            const copy = [...prev];
            copy[lineIdx] = POEM_LINES[lineIdx].slice(0, ci);
            return copy;
          });
          if (ci >= POEM_LINES[lineIdx].length) {
            clearInterval(iv);
            li += 1;
            const nextT = setTimeout(nextLine, 120);
            timeouts.push(nextT);
          }
        }, 24);
        intervals.push(iv);
      };
      nextLine();
    }, 350);
    timeouts.push(startTimer);

    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
      intervals.forEach(clearInterval);
    };
  }, [started]);

  const handleRestart = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="scene scene-6" id="scene-6" ref={sceneRef}>
      <div className="confetti-container" id="confettiContainer" aria-hidden="true">
        {started &&
          confetti.map((c) => (
            <div
              key={c.id}
              className="confetti-piece"
              style={{
                left: c.left,
                top: '-20px',
                background: c.background,
                width: c.size,
                height: c.size,
                borderRadius: c.borderRadius,
                animationDuration: c.animationDuration,
                animationDelay: c.animationDelay,
                '--cx': c.cx,
              }}
            />
          ))}
      </div>

      <div className="scene-6-content">
        <span className="big-heart" aria-hidden="true">
          💕
        </span>

        <h2 className="finale-title">Whispers of Love</h2>
        <p className="finale-sub">You are my greatest adventure 💕</p>

        <div className="finale-divider" aria-hidden="true">
          <span />
          <span className="divider-heart">♥</span>
          <span />
        </div>

        <div className="finale-poem">
          <p className="poem-line" id="poemLine1">
            {poemLines[0]}
          </p>
          <p className="poem-line" id="poemLine2">
            {poemLines[1]}
          </p>
          <p className="poem-line" id="poemLine3">
            {poemLines[2]}
          </p>
          <p className="poem-line" id="poemLine4">
            {poemLines[3]}
          </p>
        </div>

        <div className="finale-notes">
          <div className="note-card note-1">
            <span>🌹</span>
            <p>
              Every day with you
              <br />
              is a beautiful gift
            </p>
          </div>
          <div className="note-card note-2">
            <span>💌</span>
            <p>
              You are home
              <br />
              wherever you are
            </p>
          </div>
          <div className="note-card note-3">
            <span>✨</span>
            <p>
              I choose you
              <br />a thousand times over
            </p>
          </div>
        </div>

        <p className="finale-signature" id="finaleSignature">
          {signature}
        </p>

        <button
          type="button"
          className="btn-restart"
          id="restartBtn"
          aria-label="Go back to beginning"
          onClick={handleRestart}
        >
          <RotateCcw size={18} strokeWidth={2.3} aria-hidden="true" />
          <span>Start Over</span>
        </button>
      </div>
    </section>
  );
}
