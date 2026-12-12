import { useMemo, useRef } from 'react';

const STAR_COLORS = ['#fff0f5', '#ffd6e7', '#ffb3cc', '#ffffff', '#ffe4ed'];
const SPARKLE_CHARS = ['✦', '✧', '✨', '⋆', '✵'];
const SPARKLE_COLORS = ['#fff', '#fda4af', '#f0d5a0'];

export default function Scene2StarryNight({ moonTrigger }) {
  const starsRef = useRef(null);

  const stars = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => {
        const size = `${Math.random() * 3 + 1}px`;
        return {
          id: i,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDuration: `${Math.random() * 3 + 1.5}s`,
          animationDelay: `${Math.random() * 4}s`,
          width: size,
          height: size,
          background: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        };
      }),
    []
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        char: SPARKLE_CHARS[Math.floor(Math.random() * SPARKLE_CHARS.length)],
        left: `${Math.random() * 90 + 5}%`,
        top: `${Math.random() * 90 + 5}%`,
        animationDuration: `${Math.random() * 3 + 2}s`,
        animationDelay: `${Math.random() * 3}s`,
        color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
      })),
    []
  );

  const handleMouseMove = (e) => {
    if (!starsRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const cy = (e.clientY - rect.top - rect.height / 2) / rect.height;
    starsRef.current.style.transform = `translate(${cx * 20}px, ${cy * 20}px)`;
  };

  return (
    <section className="scene scene-2" id="scene-2" onMouseMove={handleMouseMove}>
      <div className="stars-container" id="starsContainer" ref={starsRef} aria-hidden="true">
        {stars.map((s) => (
          <div
            key={s.id}
            className="star"
            style={{
              left: s.left,
              top: s.top,
              animationDuration: s.animationDuration,
              animationDelay: s.animationDelay,
              width: s.width,
              height: s.height,
              background: s.background,
            }}
          />
        ))}
      </div>

      <div key={moonTrigger} className="moon" aria-hidden="true" />

      <div className="floating-sparkles" id="sparklesContainer" aria-hidden="true">
        {sparkles.map((sp) => (
          <span
            key={sp.id}
            style={{
              left: sp.left,
              top: sp.top,
              animationDuration: sp.animationDuration,
              animationDelay: sp.animationDelay,
              color: sp.color,
            }}
          >
            {sp.char}
          </span>
        ))}
      </div>

      <div className="scene-2-content">
        <blockquote className="quote reveal">
          "In the quiet of the night,
          <br />I found you."
        </blockquote>
        <p className="sub-quote reveal reveal-delay-2">You became my favorite chapter.</p>
      </div>
    </section>
  );
}
