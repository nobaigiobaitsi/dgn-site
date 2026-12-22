import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../hooks/useLocale.js';
import { company, telephoneLink } from '../data/company.js';
import { Icon } from './Icons.jsx';
import { Logo } from './Header.jsx';
import { Dialog } from './Dialog.jsx';

function Email() {
  const { t, language } = useLocale();
  const link = useRef(null);
  const timer = useRef();
  const [message, setMessage] = useState('');
  useEffect(() => {
    setMessage('');
    return () => clearTimeout(timer.current);
  }, [language]);

  async function copyEmail() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(company.email);
      setMessage(t('Το email αντιγράφηκε', 'Email copied'));
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setMessage(t('Επιλέχθηκε για αντιγραφή', 'Selected for copying'));
    }
    timer.current = setTimeout(() => setMessage(''), 2600);
  }

  return (
    <div className="email">
      <a href={'mailto:' + company.email} id="email" ref={link}>
        {company.email}
      </a>
      <button
        type="button"
        className="copy"
        aria-label={t('Αντιγραφή email', 'Copy email')}
        onClick={copyEmail}
      >
        <Icon name="copy" />
      </button>
      <span id="copy-status" role="status">
        {message}
      </span>
    </div>
  );
}

function Credits({ onDismiss }) {
  const { t } = useLocale();
  return (
    <Dialog id="credits" onDismiss={onDismiss}>
      <h2 id="credits-title">{t('Πηγές εικόνων', 'Image credits')}</h2>
      <p>
        {t(
          'Η κατοικία και το σχέδιο στην εισαγωγή δημιουργήθηκαν με τεχνητή νοημοσύνη. Οι διαδρομές των εγκαταστάσεων είναι ενδεικτικές. Η κατοικία είναι εικαστική πρόταση και δεν ανήκει στο αρχείο έργων της DGN.',
          'The residence and drawing in the introduction are AI-generated illustrations. The building services are shown schematically. This concept is an illustration, separate from the DGN project archive.',
        )}
      </p>
      <p>
        {t(
          'Οι φωτογραφίες παρουσιάζουν τους χώρους στους οποίους εργάστηκε η DGN. Σε κάθε έργο αναφέρεται το αντικείμενο που ανέλαβε η εταιρεία.',
          'Venue photographs illustrate the spaces where DGN worked. Each entry describes the specific scope of the company’s work.',
        )}
      </p>
      <ul>
        <li>
          <a href="https://www.dgncon.com/" target="_blank" rel="noopener">
            {t(
              'Αρχείο DGN · Πορτρέτο και εξωτερική όψη Kythea',
              'DGN archive · Founder portrait and Kythea exterior',
            )}
          </a>
        </li>
        <li>
          <a href="https://www.kythea.gr/gallery/" target="_blank" rel="noopener">
            Kythea Resort
          </a>
        </li>
        <li>
          <a href="https://www.citylink.gr/culture-3/theatro-pallas/" target="_blank" rel="noopener">
            {t('City Link · Θέατρο Παλλάς', 'City Link · Pallas Theatre')}
          </a>
        </li>
        <li>
          <a
            href="https://www.villagecinemas.gr/el/gia-etaireies/ekdiloseis-sta-village/"
            target="_blank"
            rel="noopener"
          >
            Village Cinemas
          </a>
        </li>
      </ul>
    </Dialog>
  );
}

export function Footer({ inert }) {
  const { t, local } = useLocale();
  const [showCredits, setShowCredits] = useState(false);
  return (
    <footer className="pad" id="contact" inert={inert}>
      <div className="eyebrow">
        <i />
        <span>{t('Επικοινωνία', 'Contact')}</span>
      </div>
      <h2>{t('Μιλήστε μας για το έργο σας.', 'Tell us about your project.')}</h2>
      <div className="contact-data">
        <div>
          <h3>Email</h3>
          <Email />
        </div>
        <div>
          <h3>{t('Τηλέφωνα', 'Telephone')}</h3>
          {company.phones.map((phone) => (
            <a key={phone} href={telephoneLink(phone)}>
              {phone}
            </a>
          ))}
        </div>
        <div>
          <h3>{t('Γραφείο', 'Office')}</h3>
          <a href={company.map} rel="noopener noreferrer" target="_blank">
            <span>{local(company.street)}</span>
            <br />
            <span>{local(company.city)}</span>
          </a>
        </div>
      </div>
      <div className="footer-end">
        <Logo />
        <span>© {new Date().getFullYear()} DGN Constructions</span>
        <button className="credits-open" type="button" onClick={() => setShowCredits(true)}>
          {t('Πηγές εικόνων', 'Image credits')}
        </button>
        <a href="#home">{t('Επιστροφή στην αρχή', 'Back to top')}</a>
      </div>
      {showCredits && <Credits onDismiss={() => setShowCredits(false)} />}
    </footer>
  );
}
