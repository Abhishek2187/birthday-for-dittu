import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { blowOutAll, blowOutCandle, relight, saveWish } from '../store/celebrationSlice';
import { useBlowDetector } from '../hooks/useBlowDetector';
import { CANDLE_COUNT, COPY } from '../data/content';
import Burst from './Burst';

const SPARKS = ['✨', '💫', '🤍'];
const MIC_NOTES = {
  asking: COPY.micAsking,
  listening: COPY.micListening,
  blocked: COPY.micBlocked,
};

export default function CakeCandles() {
  const dispatch = useDispatch();
  const candlesLit = useSelector((s) => s.celebration.candlesLit);
  const wish = useSelector((s) => s.celebration.wish);
  const [micOn, setMicOn] = useState(false);
  const [draft, setDraft] = useState('');

  const litCount = candlesLit.filter(Boolean).length;
  const allOut = litCount === 0;
  const micActive = micOn && !allOut;

  const micStatus = useBlowDetector(micActive, () => {
    dispatch(blowOutAll());
    setMicOn(false);
  });

  function blowAllCandles() {
    dispatch(blowOutAll());
    setMicOn(false);
  }

  function handleWish(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    dispatch(saveWish(draft));
    setDraft('');
  }

  return (
    <section id="wish" className="block cake-section" aria-labelledby="wish-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="wish-title">{COPY.wishTitle}</h2>
          <p>{COPY.wishSub}</p>
        </header>

        <div className="cake-stage" style={{ '--lit': litCount / CANDLE_COUNT }}>
          <div className="candles">
            {candlesLit.map((lit, i) => (
              <button
                key={i}
                type="button"
                className={`candle ${lit ? 'is-lit' : 'is-out'}`}
                style={{ '--flicker-delay': `${((i * 0.37) % 1.5).toFixed(2)}s` }}
                onClick={() => dispatch(blowOutCandle(i))}
                disabled={!lit}
                aria-label={lit ? `Blow out candle ${i + 1}` : `Candle ${i + 1}, blown out`}
              >
                <span className="flame" aria-hidden="true" />
                <span className="smoke" aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="tier tier-top" aria-hidden="true" />
          <div className="tier tier-bottom" aria-hidden="true" />
          <div className="plate" aria-hidden="true" />
          {allOut && (
            <Burst key="sparks" items={SPARKS} count={18} radius={170} originY="24%" fade />
          )}
        </div>

        <div className="cake-actions">
          {!allOut && (
            <>
              <button type="button" className="btn" onClick={blowAllCandles}>
                {COPY.blowAll}
              </button>
              <button
                type="button"
                className="btn btn-quiet"
                aria-pressed={micOn}
                onClick={() => setMicOn((on) => !on)}
              >
                {micOn ? COPY.micStop : COPY.micStart}
              </button>
            </>
          )}
        </div>
        {MIC_NOTES[micStatus] && (
          <p className="note" role="status">
            {MIC_NOTES[micStatus]}
          </p>
        )}

        {allOut && !wish && (
          <form className="glass wish" onSubmit={handleWish}>
            <label htmlFor="wish-input">{COPY.wishLabel}</label>
            <input
              id="wish-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={COPY.wishPlaceholder}
              maxLength={140}
              autoComplete="off"
            />
            <button type="submit" className="btn" disabled={!draft.trim()}>
              {COPY.wishKeep}
            </button>
          </form>
        )}

        {wish && (
          <div className="glass wish wish-kept">
            <p className="wish-title">{COPY.wishSaved}</p>
            <blockquote>{wish}</blockquote>
            <button type="button" className="btn btn-quiet" onClick={() => dispatch(relight())}>
              {COPY.relight}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
