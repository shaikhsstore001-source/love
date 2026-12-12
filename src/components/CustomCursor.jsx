import { useEffect, useRef } from 'react';

const HEART_CHARS = ['♥', '💕', '💖', '💗', '💓'];

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(min-width: 769px) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    let mouseX = -100;
    let mouseY = -100;
    let cursorX = -100;
    let cursorY = -100;
    let rafId = 0;

    const spawnHeart = (x, y) => {
      const h = document.createElement('div');
      h.className = 'heart-cursor';
      h.textContent = HEART_CHARS[Math.floor(Math.random() * HEART_CHARS.length)];
      h.style.left = `${x + Math.random() * 30 - 15}px`;
      h.style.top = `${y + Math.random() * 30 - 15}px`;
      h.style.fontSize = `${Math.random() * 12 + 12}px`;
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`;
        dotRef.current.style.top = `${mouseY}px`;
      }
      if (Math.random() < 0.04) {
        spawnHeart(e.clientX, e.clientY);
      }
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.12;
      cursorY += (mouseY - cursorY) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${cursorX}px`;
        cursorRef.current.style.top = `${cursorY}px`;
      }
      rafId = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef} aria-hidden="true" />
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
