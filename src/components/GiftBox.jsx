import { useDispatch, useSelector } from 'react-redux';
import { setGiftOpened } from '../store/celebrationSlice';
import { COPY } from '../data/content';
import Teddy from './Teddy';
import Burst from './Burst';

const POP_ITEMS = ['🌹', '💌', '🎁', '🍫', '💖', '🎀', '🧸', '✨'];

export default function GiftBox() {
  const dispatch = useDispatch();
  const opened = useSelector((s) => s.celebration.giftOpened);

  return (
    <section id="gift" className="block gift" aria-labelledby="gift-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="gift-title">{COPY.giftTitle}</h2>
          <p>{COPY.giftSub}</p>
        </header>

        <div className={`gift-stage${opened ? ' is-open' : ''}`}>
          <div className="teddy" aria-hidden={!opened}>
            <Teddy />
            <p className="teddy-sign">{COPY.message}</p>
          </div>

          <div className="chocolate" aria-hidden="true" />

          <button
            type="button"
            className="box"
            aria-expanded={opened}
            aria-label={opened ? COPY.giftClose : COPY.giftOpen}
            onClick={() => dispatch(setGiftOpened(!opened))}
          >
            <span className="box-body" />
            <span className="box-lid">
              <span className="bow" aria-hidden="true">
                🎀
              </span>
            </span>
          </button>

          {opened && <Burst key="pop" items={POP_ITEMS} count={14} radius={220} originY="62%" />}
        </div>
      </div>
    </section>
  );
}
