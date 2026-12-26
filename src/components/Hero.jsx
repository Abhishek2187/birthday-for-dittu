import { useEffect, useState } from 'react';
import { COPY, HER_NAME } from '../data/content';

// Reveals text one character at a time, with a timeout per character.
function useTyped(text, speed = 38) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= text.length) return undefined;
    const id = window.setTimeout(() => setCount((c) => c + 1), speed);
    return () => window.clearTimeout(id);
  }, [count, text, speed]);

  return text.slice(0, count);
}

const BULB_COUNT = 15;
const BULBS = Array.from({ length: BULB_COUNT }, (_, i) => {
  const t = i / (BULB_COUNT - 1);
  return {
    x: 4 + 92 * t,
    y: 6 + 40 * t * (1 - t), // sits on the same curve as the wire path below
    delay: `${((i * 0.41) % 3.2).toFixed(2)}s`,
  };
});

function FairyLights() {
  return (
    <svg className="fairy-lights" viewBox="0 0 100 24" aria-hidden="true" focusable="false">
      <path d="M4 6 Q50 26 96 6" />
      {BULBS.map((bulb, i) => (
        <circle key={i} cx={bulb.x} cy={bulb.y} r="1.1" style={{ animationDelay: bulb.delay }} />
      ))}
    </svg>
  );
}

export default function Hero() {
  const tagline = useTyped(COPY.tagline);
  const typing = tagline.length < COPY.tagline.length;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <FairyLights />
      <p className="hero-bengali" lang="bn">
        {COPY.bengali}
      </p>
      <h1 id="hero-title">Happy birthday, {HER_NAME}</h1>
      <p className="hero-tagline">
        {tagline}
        {typing && <span className="caret" aria-hidden="true" />}
      </p>
      <a className="scroll-cue" href="#us">
        {COPY.begin}
      </a>
    </section>
  );
}
