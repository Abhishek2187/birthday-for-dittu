import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closePhoto, openPhoto } from '../store/gallerySlice';
import { COPY, MOMENTS } from '../data/content';
import { asset } from '../utils/asset';

export default function Lightbox() {
  const dispatch = useDispatch();
  const index = useSelector((s) => s.gallery.activeIndex);
  const isOpen = index !== null;
  const total = MOMENTS.length;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') dispatch(closePhoto());
      if (event.key === 'ArrowRight') dispatch(openPhoto((index + 1) % total));
      if (event.key === 'ArrowLeft') dispatch(openPhoto((index - 1 + total) % total));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, index, total, dispatch]);

  if (!isOpen) return null;
  const moment = MOMENTS[index];

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo"
      onClick={() => dispatch(closePhoto())}
    >
      <figure className="glass lightbox-card" onClick={(event) => event.stopPropagation()}>
        <img src={asset(moment.src)} alt={moment.alt} />
        <figcaption>{moment.line}</figcaption>
        <div className="lightbox-controls">
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => dispatch(openPhoto((index - 1 + total) % total))}
          >
            {COPY.prev}
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => dispatch(closePhoto())}>
            {COPY.close}
          </button>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => dispatch(openPhoto((index + 1) % total))}
          >
            {COPY.next}
          </button>
        </div>
      </figure>
    </div>
  );
}
