import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../hooks/useLocale.js';
import { Cover } from './Cover.jsx';
import { Elevation } from './Elevation.jsx';
import { chapters } from './chapters.js';
import { travelScale } from './timing.js';
import { mountJourney } from './mountJourney.js';
import { AudioEngine } from './sound.js';

export function Journey({ portfolioRef, clean, onClean }) {
  const { t, language } = useLocale();
  const section = useRef(null);
  const player = useRef(null);
  const split = useRef(73);
  const [sound, setSound] = useState(false);
  const [{ active, state }, setPlayback] = useState({ active: 0, state: 'play' });
  const chapter = chapters[active];
  const playLabel =
    state === 'pause'
      ? t('Παύση', 'Pause')
      : state === 'replay'
        ? t('Από την αρχή', 'Replay')
        : t('Αναπαραγωγή', 'Play');

  useEffect(() => {
    player.current = mountJourney({
      journey: section.current,
      portfolio: portfolioRef.current,
      split,
      onPlayback: setPlayback,
      onSound: setSound,
    });
    return () => {
      player.current.dispose();
      player.current = null;
    };
  }, [portfolioRef]);

  useEffect(() => {
    player.current?.reflow();
  }, [language]);

  const play = () => player.current?.run();
  const seek = (item) => player.current?.seek(item.at);

  return (
    <div id="home" ref={section} className="journey active" style={{ '--travel': travelScale }}>
      <div className="journey-pin">
        <Cover
          split={split}
          clean={clean}
          onClean={onClean}
          onPlay={play}
          onExplore={() => seek(chapters[0])}
        />
        <section
          id="construction"
          inert
          aria-hidden="true"
          aria-label={t('Από τη μελέτη έως την παράδοση της κατοικίας', 'Building a home, from design to handover')}
        >
          <Elevation />
          <div className="film-light" />
          <div className="film-copy">
            <div className="eyebrow">
              <i />
              <span>
                {t('Κατασκευή κατοικίας', 'Building a home')} · {String(active + 1).padStart(2, '0')} /{' '}
                {String(chapters.length).padStart(2, '0')}
              </span>
            </div>
            <h2 id="chapter-heading" aria-live="polite" aria-atomic="true">
              {t(...chapter.heading)}
            </h2>
            <p>{t(...chapter.body)}</p>
          </div>
          <div className="film-controls">
            <button
              type="button"
              className="film-play"
              onClick={play}
              data-state={state}
              title={playLabel}
              aria-label={playLabel}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path className="p-play" d="M6 3.5v17L20 12z" />
                <path className="p-pause" d="M5 4h5v16H5zm9 0h5v16h-5z" />
                <path
                  className="p-replay"
                  d="M4.6 9A8 8 0 1 1 5 16M5 4v5h5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </button>
            <div
              className="film-strip"
              role="group"
              aria-label={t('Επιλογή σταδίου', 'Select a construction stage')}
            >
              {chapters.map((item, index) => (
                <button
                  key={item.start}
                  type="button"
                  onClick={() => seek(item)}
                  aria-current={index === active ? 'step' : undefined}
                  aria-label={t(...item.name)}
                >
                  <span>{t(...item.name)}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              id="sonic"
              hidden={!AudioEngine}
              aria-pressed={sound}
              aria-label={t('Μουσική', 'Music')}
              onClick={() => player.current?.toggleSound()}
            >
              <svg
                width="26"
                height="22"
                viewBox="0 0 26 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M3 8v6M8 5v12M13 1v20M18 5v12M23 8v6" />
                <path className="sound-slash" d="m1 1 24 20" />
              </svg>
            </button>
            <a className="film-skip" href="#projects">
              {t('Στα έργα', 'Our projects')}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
