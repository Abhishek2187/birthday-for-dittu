import { useEffect, useRef, useState } from 'react';

const LOUD_RMS = 0.2; // how strong the breath must be, on a 0 to 1 scale
const SUSTAIN_MS = 350; // how long it must stay loud before it counts as a blow

// Listens to the microphone while `enabled` is true and calls onBlow once a breath is detected.
// Returns a status: 'off' | 'asking' | 'listening' | 'blocked'.
export function useBlowDetector(enabled, onBlow) {
  const [status, setStatus] = useState('off');
  const onBlowRef = useRef(onBlow);

  useEffect(() => {
    onBlowRef.current = onBlow;
  });

  useEffect(() => {
    if (!enabled) {
      setStatus('off');
      return undefined;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus('blocked');
      return undefined;
    }

    let cancelled = false;
    let stream = null;
    let context = null;
    let frame = 0;

    setStatus('asking');
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((mic) => {
        if (cancelled) {
          mic.getTracks().forEach((track) => track.stop());
          return;
        }
        stream = mic;
        context = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = context.createAnalyser();
        analyser.fftSize = 1024;
        context.createMediaStreamSource(stream).connect(analyser);

        const samples = new Uint8Array(analyser.fftSize);
        let loudSince = 0;
        setStatus('listening');

        const tick = () => {
          analyser.getByteTimeDomainData(samples);
          let sum = 0;
          for (let i = 0; i < samples.length; i += 1) {
            const v = (samples[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / samples.length);
          const now = performance.now();

          if (rms > LOUD_RMS) {
            if (!loudSince) loudSince = now;
            if (now - loudSince > SUSTAIN_MS) {
              onBlowRef.current?.();
              return;
            }
          } else {
            loudSince = 0;
          }
          frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      })
      .catch(() => {
        if (!cancelled) setStatus('blocked');
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((track) => track.stop());
      context?.close();
    };
  }, [enabled]);

  return status;
}
