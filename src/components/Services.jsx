import { useState } from 'react';
import { useLocale } from '../hooks/useLocale.js';
import { ServiceDrawing } from './ServiceDrawing.jsx';
import { Icon } from './Icons.jsx';
import services from '../data/services.json';

export function Services({ clean, projects, openProject }) {
  const { local, t } = useLocale();
  const [panel, setPanel] = useState(0);
  return (
    <section id="services" className="services pad" inert={clean}>
      <div className="service-info">
        <h2>{t('Υπηρεσίες', 'Services')}</h2>
        <div className="service-list">
          {services.map(({ title, body, exampleId }, index) => {
            const example = projects.find((project) => project.id === exampleId);
            return (
              <details key={exampleId} open={index === panel}>
                <summary
                  onClick={(event) => {
                    event.preventDefault();
                    setPanel(index === panel ? null : index);
                  }}
                >
                  <span>{local(title)}</span>
                  <Icon name="plus" />
                </summary>
                <p>{local(body)}</p>
                {example && (
                  <button
                    className="example"
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => openProject(exampleId)}
                  >
                    {local(example.title)}
                  </button>
                )}
              </details>
            );
          })}
        </div>
      </div>
      <div className="drawing" id="drawing" aria-hidden="true" data-step={panel ?? 0}>
        <ServiceDrawing />
      </div>
    </section>
  );
}
