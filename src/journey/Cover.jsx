import { useRef } from 'react';
import { Icon } from '../components/Icons.jsx';
import { useLocale } from '../hooks/useLocale.js';
import { media } from '../services/media.js';
import { useComparison } from './useComparison.js';

export function Cover({ split, clean, onClean, onPlay, onExplore }) {
  const { t } = useLocale();
  const cover = useRef(null);
  const compare = useComparison(cover, split);
  const value = Math.round(compare.percent);
  const cleanLabel = clean
    ? t('Εμφάνιση κειμένου', 'Show text')
    : t('Προβολή χωρίς κείμενο', 'View without text');

  return (
    <section
      ref={cover}
      className={compare.classes}
      id="cover"
      aria-label="DGN Constructions"
      data-edge={compare.edge}
      style={{ '--split': compare.percent + '%' }}
    >
      <div id="scene">
        <img
          className="scene-img"
          src={media('images/residence.jpg')}
          width="1672"
          height="941"
          fetchPriority="high"
          alt={t(
            'Γωνιακή απεικόνιση κατοικίας με γυάλινη πρόσοψη, ελιά στο αίθριο και πισίνα στο σούρουπο',
            'Illustration of the glazed corner of a home with a courtyard olive tree and a pool at dusk',
          )}
        />
        <img
          className="scene-img blueprint"
          src={media('images/draft.svg')}
          width="1672"
          height="941"
          alt=""
          fetchPriority="high"
        />
      </div>
      <div className="shade" />
      <div className="hero-content" inert={clean}>
        <div className="eyebrow hero-label">
          <i />
          <span>{t('Κατασκευαστική εταιρεία από το 1987', 'Construction & engineering since 1987')}</span>
        </div>
        <h1>
          <span>{t('Η αθέατη όψη', 'Behind every')}</span>
          <br />
          <span>{t('κάθε κτιρίου', 'façade')}</span>
          <em>.</em>
        </h1>
        <p>
          {t(
            'Οικοδομικά & ηλεκτρομηχανολογικά έργα',
            'Building construction & electromechanical installations',
          )}
        </p>
        <div className="cover-actions">
          <button
            type="button"
            className="cta start-film"
            onClick={onPlay}
            aria-label={t(
              'Δείτε πώς χτίζεται μια κατοικία, από τη μελέτη έως την παράδοση',
              'See how it’s built, from design to handover',
            )}
          >
            <svg viewBox="0 0 24 24" className="start-symbol" aria-hidden="true">
              <path fill="currentColor" d="M6 3.5v17L20 12z" />
            </svg>
            <span>{t('Δείτε πώς χτίζεται', 'See how it’s built')}</span>
          </button>
          <a className="browse" href="#projects">
            <Icon name="grid" />
            <span>{t('Τα έργα μας', 'Our projects')}</span>
          </a>
        </div>
      </div>
      <div className="slider-rail">
        <div
          id="compare"
          tabIndex={0}
          role="slider"
          aria-orientation="horizontal"
          aria-label={t(
            'Σύρετε για σύγκριση σχεδίου και κατασκευής',
            'Drag to compare the drawing with the building',
          )}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={t(
            value + '% κατασκευή, ' + (100 - value) + '% σχέδιο',
            value + '% built, ' + (100 - value) + '% drawing',
          )}
          style={{ '--bias': compare.bias + 'px' }}
          {...compare.events}
        >
          <span className="grab">
            <svg viewBox="0 0 32 18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="m10 3-6 6 6 6m12-12 6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
      <div className="hero-floor">
        <button type="button" className="scroll-link" onClick={onExplore} inert={clean}>
          <span className="mouse" />
          <span>{t('Ξεκινήστε από το σχέδιο', 'Start with the drawing')}</span>
        </button>
        <div className="legend">
          <button type="button" data-side="100" onClick={() => compare.choose(100)}>
            <Icon name="cube" />
            <span>{t('Κατασκευή', 'Built')}</span>
          </button>
          <button type="button" data-side="0" onClick={() => compare.choose(0)}>
            <Icon name="plan" />
            <span>{t('Σχέδιο', 'Drawing')}</span>
          </button>
        </div>
        <button
          className="clean-view"
          type="button"
          aria-label={cleanLabel}
          title={cleanLabel}
          aria-pressed={clean}
          onClick={() => onClean(!clean)}
        >
          <Icon name={clean ? 'x' : 'frame'} />
        </button>
      </div>
    </section>
  );
}
