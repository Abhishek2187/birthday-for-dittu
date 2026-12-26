import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import CouplePhoto from './components/CouplePhoto';
import MomentsGallery from './components/MomentsGallery';
import CakeCandles from './components/CakeCandles';
import GiftBox from './components/GiftBox';
import Lightbox from './components/Lightbox';
import { COPY, SKY_STOPS } from './data/content';
import { skyAt } from './utils/sky';

export default function App() {
  // 0 at the top of the page, 1 at the bottom. Drives the sky colour and the stars.
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const [skyTop, skyBottom] = skyAt(progress, SKY_STOPS);
  const night = Math.min(1, Math.max(0, (progress - 0.3) * 2.2));

  return (
    <>
      <div
        className="sky"
        style={{ '--sky-top': skyTop, '--sky-bottom': skyBottom }}
        aria-hidden="true"
      />
      <div className="stars" style={{ '--night': night }} aria-hidden="true" />

      <main className="page">
        <Hero />
        <CouplePhoto />
        <MomentsGallery />
        <CakeCandles />
        <GiftBox />
        <footer className="sign-off">
          <p>{COPY.signoff}</p>
        </footer>
      </main>

      <Lightbox />
    </>
  );
}
