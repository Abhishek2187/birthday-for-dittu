import { COUPLE } from '../data/content';
import { asset } from '../utils/asset';

export default function CouplePhoto() {
  return (
    <section id="us" className="block couple" aria-label="Us">
      <div className="wrap couple-wrap">
        <div className="couple-stage">
          <figure className="glass couple-frame">
            <img src={asset(COUPLE.src)} alt={COUPLE.alt} />
            <figcaption>{COUPLE.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
