import { useLocale } from '../hooks/useLocale.js';
import { media } from '../services/media.js';

export function Company({ clean }) {
  const { t } = useLocale();
  return (
    <section className="company pad" id="company" inert={clean}>
      <figure className="portrait">
        <div>
          <img
            src={media('images/dionysis-nasiopoulos.jpg')}
            width="1190"
            height="856"
            alt={t('Διονύσης Νασιόπουλος', 'Dionysis Nasiopoulos')}
            loading="lazy"
          />
        </div>
        <figcaption>
          <span>{t('Διονύσης Νασιόπουλος', 'Dionysis Nasiopoulos')}</span>
          <small>{t('Μηχανολόγος Μηχανικός, Ιδρυτής & CEO', 'Mechanical Engineer, Founder & CEO')}</small>
        </figcaption>
      </figure>
      <div className="company-copy">
        <div className="eyebrow">
          <i></i>
          <span>{t('Η εταιρεία', 'About DGN')}</span>
        </div>
        <h2>{t('Από το 1987', 'Since 1987')}</h2>
        <p className="lead">
          {t(
            'Σε ένα θέατρο, το κοινό βλέπει τη σκηνή. Η δική μας δουλειά συχνά αρχίζει πίσω της, στις εγκαταστάσεις που κάνουν τον χώρο να λειτουργεί.',
            'In a theatre, the audience sees the stage. Our work often begins behind it, in the systems that keep the venue running.',
          )}
        </p>
        <p>
          {t(
            'Με έδρα την Αθήνα, η DGN Constructions αναλαμβάνει τη μελέτη, την κατασκευή και την επίβλεψη οικοδομικών έργων και ηλεκτρομηχανολογικών εγκαταστάσεων. Έχουμε εργαστεί σε κατοικίες, ξενοδοχεία, βιομηχανικές μονάδες, τηλεοπτικά στούντιο και κινηματογράφους.',
            'Based in Athens, DGN Constructions designs, builds and supervises building works and electromechanical installations. Our experience spans homes, hotels, industrial facilities, television studios and cinemas.',
          )}
        </p>
      </div>
    </section>
  );
}
