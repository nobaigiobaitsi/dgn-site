import { useState } from 'react';
import { useLocale } from '../hooks/useLocale.js';
import { selectProjects } from '../services/catalog.js';
import { media } from '../services/media.js';
import { Icon } from './Icons.jsx';

function ProjectLink({ project, onOpen, featured = false }) {
  const { local } = useLocale();
  const cover = project.photos[0];
  return (
    <button
      className={featured ? 'project-card' : 'project-row'}
      type="button"
      aria-haspopup="dialog"
      data-project={project.id}
      onClick={() => onOpen(project.id)}
    >
      {featured ? (
        <>
          <span className="card-image">
            <img src={media(cover.src)} loading="lazy" decoding="async" alt={local(cover.alt)} />
          </span>
          <span className="card-foot">
            <span className="card-copy">
              <strong>{local(project.title)}</strong>
              <span className="project-meta">
                {local(project.type)} · {local(project.place)}
              </span>
            </span>
            <span className="round">
              <Icon name="plus" />
            </span>
          </span>
        </>
      ) : (
        <>
          <strong>{local(project.title)}</strong>
          <span>{local(project.type)}</span>
          <span>{local(project.place)}</span>
          <span className="round">
            <Icon name="plus" />
          </span>
        </>
      )}
    </button>
  );
}

export function Projects({ sectionRef, catalog, openProject, clean }) {
  const { t, local } = useLocale();
  const [view, setView] = useState('featured');
  const [selectedTag, setTag] = useState('all');
  const { projects, categories } = catalog;
  const category = Object.hasOwn(categories, selectedTag) ? selectedTag : 'all';
  const featured = selectProjects(projects, 'featured');
  const archive = selectProjects(projects, 'archive', category);
  const showingPhotos = view === 'featured' && featured.length > 0;
  const onOpen = (id) => openProject(id, showingPhotos ? featured : archive);

  return (
    <section ref={sectionRef} id="projects" className="projects pad" inert={clean}>
      <svg id="project-bridge" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" />
      <div className="section-top">
        <h2>{t('Τα έργα μας', 'Our projects')}</h2>
        <div className="mode" role="group" aria-label={t('Προβολή έργων', 'Project view')}>
          {featured.length > 0 && (
            <button type="button" aria-pressed={showingPhotos} onClick={() => setView('featured')}>
              <Icon name="grid" />
              <span>{t('Επιλεγμένα', 'Selected')}</span>
            </button>
          )}
          <button type="button" aria-pressed={!showingPhotos} onClick={() => setView('archive')}>
            <Icon name="list" />
            <span>{t('Όλα τα έργα', 'All projects')}</span>
            <sup>{projects.length}</sup>
          </button>
        </div>
      </div>
      <div id="featured" className="featured" hidden={!showingPhotos}>
        {featured.map((project) => (
          <ProjectLink key={project.id} project={project} featured onOpen={onOpen} />
        ))}
      </div>
      <div id="archive" hidden={showingPhotos}>
        <div className="filters" role="group" aria-label={t('Φίλτρα έργων', 'Project filters')}>
          {Object.entries(categories).map(([key, name]) => (
            <button key={key} type="button" aria-pressed={key === category} onClick={() => setTag(key)}>
              {local(name)}
            </button>
          ))}
        </div>
        <div className="project-list">
          {archive.map((project) => (
            <ProjectLink key={project.id} project={project} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
