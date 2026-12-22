import { useLayoutEffect, useRef, useState } from 'react';
import { useLocale } from '../hooks/useLocale.js';
import { company, telephoneLink } from '../data/company.js';
import { media } from '../services/media.js';

const links = [
  ['home', 'Αρχική', 'Home'],
  ['projects', 'Έργα', 'Projects'],
  ['company', 'Εταιρεία', 'About us'],
  ['services', 'Υπηρεσίες', 'Services'],
  ['contact', 'Επικοινωνία', 'Contact'],
];

export function Logo({ onClick }) {
  return (
    <a className="logo" href="#home" aria-label="DGN Constructions" onClick={onClick}>
      <img src={media('dgn.svg')} width="170" height="52" alt="DGN" />
      <span>CONSTRUCTIONS</span>
    </a>
  );
}

function useSection(header) {
  const [current, setCurrent] = useState('home');
  const [solid, setSolid] = useState(false);

  useLayoutEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id));
    let frame;
    function measure() {
      const threshold = Math.min(window.innerHeight * 0.36, 330);
      const last = window.scrollY + window.innerHeight + 6 >= document.documentElement.scrollHeight;
      const active = sections.findLast((section) => section.getBoundingClientRect().top <= threshold);
      setCurrent(last ? 'contact' : (active?.id ?? 'home'));
      setSolid(sections[1].getBoundingClientRect().top <= header.current.offsetHeight + 6);
      frame = 0;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(schedule);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [header]);
  return { current, solid };
}

export function Header({ clean, open, onMenu }) {
  const { t, language, setLanguage } = useLocale();
  const header = useRef(null);
  const menu = useRef(null);
  const { current, solid } = useSection(header);
  const closeMenu = () => onMenu(false);

  useLayoutEffect(() => {
    if (!open) return;
    function onKey(event) {
      if (event.key === 'Escape') {
        onMenu(false);
        menu.current.focus();
      }
    }
    const mediaQuery = matchMedia('(max-width: 860px)');
    const hide = () => onMenu(false);
    mediaQuery.addEventListener('change', hide);
    document.addEventListener('keydown', onKey);
    document.body.classList.add('menu-open');
    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', onKey);
      mediaQuery.removeEventListener('change', hide);
    };
  }, [open, onMenu]);

  return (
    <>
      <a className="skip" href="#projects" inert={open || clean}>
        {t('Μετάβαση στα έργα', 'Skip to projects')}
      </a>
      <header ref={header} id="header" inert={clean} className={solid ? 'solid' : ''}>
        <Logo onClick={closeMenu} />
        <nav id="nav" aria-label={t('Κύρια πλοήγηση', 'Main navigation')}>
          {links.map(([id, el, en]) => (
            <a
              key={id}
              href={'#' + id}
              onClick={closeMenu}
              className={[id === 'contact' && 'mobile-contact', id === current && 'current']
                .filter(Boolean)
                .join(' ')}
              aria-current={id === current ? 'location' : undefined}
            >
              {t(el, en)}
            </a>
          ))}
          <div className="mobile-info">
            <a href={telephoneLink(company.phones[0])}>{company.phones[0]}</a>
            <a href={'mailto:' + company.email}>{company.email}</a>
          </div>
        </nav>
        <div className="head-tools">
          <div className="languages" role="group" aria-label={t('Γλώσσα', 'Language')}>
            <button
              type="button"
              lang="el"
              aria-label="Ελληνικά"
              aria-pressed={language === 'el'}
              onClick={() => setLanguage('el')}
            >
              EL
            </button>
            <span>/</span>
            <button
              type="button"
              lang="en"
              aria-label="English"
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>
          <a href="#contact" className="contact-link">
            {t('Επικοινωνία', 'Contact')}
          </a>
          <button
            type="button"
            className="menu"
            ref={menu}
            aria-expanded={open}
            aria-controls="nav"
            aria-label={t('Μενού', 'Menu')}
            onClick={() => onMenu(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  );
}
