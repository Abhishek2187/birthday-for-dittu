import { useDispatch } from 'react-redux';
import { openPhoto } from '../store/gallerySlice';
import { COPY, MOMENTS } from '../data/content';
import { asset } from '../utils/asset';

export default function MomentsGallery() {
  const dispatch = useDispatch();

  return (
    <section className="block moments" aria-labelledby="moments-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="moments-title">{COPY.momentsTitle}</h2>
          <p>{COPY.momentsSub}</p>
        </header>

        <ul className="moments-grid">
          {MOMENTS.map((moment, i) => (
            <li key={moment.src} className="moment">
              <button
                type="button"
                className="glass moment-button"
                onClick={() => dispatch(openPhoto(i))}
                aria-label={`Open photo ${i + 1} of ${MOMENTS.length}`}
              >
                <img src={asset(moment.src)} alt={moment.alt} loading="lazy" />
              </button>
              <p className="moment-line">{moment.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
