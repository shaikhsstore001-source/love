import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MEMORIES = [
  {
    src: '/Images/carousel_1.png',
    alt: 'Romantic sunset',
    caption: '"Every sunset is an opportunity to reset 🌅"',
  },
  {
    src: '/Images/carousel_2.png',
    alt: 'Heart of roses',
    caption: '"You are the rose in my garden of life 🌹"',
  },
  {
    src: '/Images/carousel_3.png',
    alt: 'Holding hands',
    caption: '"I never want to let go of this hand 🤝"',
  },
  {
    src: '/Images/carousel_4.png',
    alt: 'Floating lanterns',
    caption: '"Like lanterns, you light up my world ✨"',
  },
];

const DESKTOP_POSITIONS = [
  { tx: -340, rot: -8, scale: 0.85, z: 4 },
  { tx: -170, rot: -4, scale: 0.92, z: 6 },
  { tx: 0, rot: 0, scale: 1.05, z: 10 },
  { tx: 170, rot: 4, scale: 0.92, z: 6 },
];

const MOBILE_POSITIONS = [
  { tx: -210, rot: -8, scale: 0.72, z: 4 },
  { tx: -105, rot: -4, scale: 0.82, z: 6 },
  { tx: 0, rot: 0, scale: 0.96, z: 10 },
  { tx: 105, rot: 4, scale: 0.82, z: 6 },
];

export default function Scene5Memories() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const touchStartXRef = useRef(0);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const updateCarousel = (next) => {
    const total = MEMORIES.length;
    setActiveIndex(((next % total) + total) % total);
  };

  const positions = isMobile ? MOBILE_POSITIONS : DESKTOP_POSITIONS;

  return (
    <section className="scene scene-5" id="scene-5">
      <div className="scene-5-content">
        <p className="section-label reveal">Captured Moments</p>
        <h2 className="section-title reveal reveal-delay-1">Our Memories</h2>

        <div className="carousel-stage reveal reveal-delay-2">
          <div
            className="carousel-track"
            id="carouselTrack"
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const diff = touchStartXRef.current - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 50) {
                updateCarousel(diff > 0 ? activeIndex + 1 : activeIndex - 1);
              }
            }}
          >
            {MEMORIES.map((item, idx) => {
              const total = MEMORIES.length;
              const offset = (idx - activeIndex + total) % total;
              let posIdx;
              if (offset === 0) posIdx = 2;
              else if (offset === 1) posIdx = 3;
              else if (offset === total - 1) posIdx = 1;
              else if (offset === 2) posIdx = 3;
              else posIdx = 0;

              const pos = positions[posIdx];
              const isActive = idx === activeIndex;
              const opacity = offset <= 1 || offset >= total - 1 ? 1 : 0.5;
              const transform = isActive
                ? `translateX(0px) scale(${pos.scale}) translateZ(100px) rotate(0deg)`
                : `translateX(${pos.tx}px) rotate(${pos.rot}deg) scale(${pos.scale})`;

              return (
                <div
                  key={item.alt}
                  className={`carousel-card ${isActive ? 'active' : ''}`}
                  style={{
                    transform,
                    zIndex: pos.z,
                    opacity,
                  }}
                  onClick={() => {
                    if (!isActive) updateCarousel(idx);
                  }}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                  <p className="card-caption">{item.caption}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="carousel-controls reveal reveal-delay-3">
          <button
            type="button"
            className="carousel-btn"
            id="prevBtn"
            aria-label="Previous memory"
            onClick={() => updateCarousel(activeIndex - 1)}
          >
            <ChevronLeft size={20} strokeWidth={2.4} aria-hidden="true" />
          </button>
          <div className="carousel-dots" id="carouselDots">
            {MEMORIES.map((item, idx) => (
              <button
                key={item.alt}
                type="button"
                className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
                aria-label={`View memory ${idx + 1}`}
                onClick={() => updateCarousel(idx)}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-btn"
            id="nextBtn"
            aria-label="Next memory"
            onClick={() => updateCarousel(activeIndex + 1)}
          >
            <ChevronRight size={20} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
