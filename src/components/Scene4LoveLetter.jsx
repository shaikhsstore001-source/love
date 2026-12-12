import { useEffect, useRef, useState } from 'react';

const LETTER_HEADING = 'To You, My Love...';
const LETTER_BODY =
  'There are not enough words in any language to describe what you mean to me. You are the warmth of the morning sun, the calm of a quiet night, and the joy in between. Every day with you feels like a beautiful dream I never want to wake up from. You have changed my world in the most wonderful way, and I am so grateful that our paths crossed. Thank you for being you — for your laughter, your kindness, and your love. I carry you in my heart, always. 💕';

export default function Scene4LoveLetter() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [paperRevealed, setPaperRevealed] = useState(false);
  const [signVisible, setSignVisible] = useState(false);
  const [headingText, setHeadingText] = useState('');
  const [bodyText, setBodyText] = useState('');
  const timersRef = useRef([]);
  const paperRef = useRef(null);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => {
        clearTimeout(id);
        clearInterval(id);
      });
    };
  }, []);

  const openLetter = () => {
    if (envelopeOpen) return;

    setEnvelopeOpen(true);
    setPaperRevealed(true);
    setHeadingText(LETTER_HEADING);
    setBodyText('');

    const startBodyTimer = setTimeout(() => {
      let i = 0;
      const chunk = 4;
      const iv = setInterval(() => {
        i += chunk;
        setBodyText(LETTER_BODY.slice(0, i));
        if (i >= LETTER_BODY.length) {
          clearInterval(iv);
          setSignVisible(true);
        }
      }, 16);
      timersRef.current.push(iv);
    }, 180);

    const scrollTimer = setTimeout(() => {
      paperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 220);

    timersRef.current.push(startBodyTimer, scrollTimer);
  };

  return (
    <section className="scene scene-4" id="scene-4">
      <div className="scene-4-content">
        <p className="section-label reveal">A Message for You</p>
        <h2 className="section-title reveal reveal-delay-1">The Love Letter</h2>

        <div className="envelope-wrap reveal reveal-delay-2">
          <div
            className={`envelope ${envelopeOpen ? 'open' : ''}`}
            id="envelope"
            role="button"
            aria-label="Click to open the love letter"
            aria-expanded={envelopeOpen}
            tabIndex={0}
            onClick={openLetter}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLetter();
              }
            }}
          >
            <div className="envelope-flap" />
            <div className="envelope-body">
              <div className="envelope-bottom-left" />
              <div className="envelope-bottom-right" />
              <div className="wax-seal" aria-hidden="true">
                ♥
              </div>
            </div>
          </div>
          <p className="envelope-hint reveal reveal-delay-3" onClick={openLetter}>
            {envelopeOpen ? 'Opened with love 💌' : 'Click the envelope to open 💌'}
          </p>
        </div>

        <div
          ref={paperRef}
          className={`letter-paper ${paperRevealed ? 'revealed' : ''} ${
            signVisible ? 'sign-visible' : ''
          }`}
          id="letterPaper"
        >
          <div className="corner-rose" aria-hidden="true">
            🌹
          </div>
          <div className="letter-lines">
            <span className="letter-heading" id="letterHeading">
              {headingText}
            </span>
            <p className="letter-body" id="letterBody">
              {bodyText}
            </p>
            <p className="letter-sign" id="letterSign">
              With all my love 💕
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
