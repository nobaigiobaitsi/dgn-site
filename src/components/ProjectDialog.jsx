import { useLayoutEffect, useRef, useState } from 'react';
import { useLocale } from '../hooks/useLocale.js';
import { media } from '../services/media.js';
import { Dialog } from './Dialog.jsx';

function Gallery({ photos, index, select, zoomed, toggleZoom }) {
  const { local, t } = useLocale();
  const swipe = useRef(null);
  const ignoreUntil = useRef(0);

  function startSwipe(event) {
    if (event.pointerType === 'mouse') return;
    swipe.current = { x: event.clientX, y: event.clientY };
    ignoreUntil.current = 0;
  }
  function finishSwipe(event) {
    if (!swipe.current) return;
    const dx = event.clientX - swipe.current.x;
    const dy = event.clientY - swipe.current.y;
    swipe.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      ignoreUntil.current = performance.now() + 375;
      select(index + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <div className="gallery">
      <button
        type="button"
        className="main-photo"
        aria-label={zoomed ? t('Σμίκρυνση εικόνας', 'Reduce image') : t('Μεγέθυνση εικόνας', 'Enlarge image')}
        onClick={() => {
          if (performance.now() > ignoreUntil.current) toggleZoom();
        }}
        onPointerDown={startSwipe}
        onPointerUp={finishSwipe}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      >
        <img src={media(photos[index].src)} alt={local(photos[index].alt)} />
      </button>
      <div className="thumbs">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={local(photo.alt)}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            <img src={media(photo.src)} alt="" />
          </button>
        ))}
        <span className="counter" aria-live="polite">
          {index + 1} / {photos.length}
        </span>
      </div>
    </div>
  );
}

export function ProjectDialog({ project, onNext, onClose }) {
  const { local, t } = useLocale();
  const [photo, setPhoto] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const content = useRef(null);
  const { photos } = project;
  const count = photos.length;
  const index = count ? photo % count : 0;
  const select = (i) => setPhoto((i + count) % count);

  useLayoutEffect(() => {
    setPhoto(0);
    setZoomed(false);
  }, [project.id]);
  useLayoutEffect(() => {
    content.current.scrollTop = 0;
  }, [project.id, zoomed]);

  function handleKey(event) {
    if (!count || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    select(index + (event.key === 'ArrowRight' ? 1 : -1));
  }

  return (
    <Dialog
      id="project"
      className={!count ? 'text-only' : zoomed ? 'zoomed' : ''}
      onKeyDown={handleKey}
      focusKey={project.id}
      onDismiss={zoomed ? () => setZoomed(false) : onClose}
    >
      <div ref={content} id="project-body">
        {count > 0 && (
          <Gallery
            photos={photos}
            index={index}
            select={select}
            zoomed={zoomed}
            toggleZoom={() => setZoomed(!zoomed)}
          />
        )}
        <div className="project-text">
          <div className="eyebrow">
            <i />
            {local(project.type)}
          </div>
          <h2 id="project-title">{local(project.title)}</h2>
          <p>{local(project.about)}</p>
          <dl>
            <div>
              <dt>{t('Τοποθεσία', 'Location')}</dt>
              <dd>{local(project.location ?? project.place)}</dd>
            </div>
            <div>
              <dt>{t('Αντικείμενο της DGN', 'DGN’s scope')}</dt>
              <dd>{local(project.role)}</dd>
            </div>
          </dl>
          <div className="project-actions">
            {count > 1 && (
              <button type="button" className="next-photo" onClick={() => select(index + 1)}>
                {t('Επόμενη φωτογραφία', 'Next photo')}
              </button>
            )}
            <button type="button" className="next-project" onClick={onNext}>
              {t('Επόμενο έργο', 'Next project')}
            </button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
