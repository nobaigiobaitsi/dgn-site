import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { IconSymbols } from './components/Icons.jsx';
import { Header } from './components/Header.jsx';
import { Journey } from './journey/Journey.jsx';
import { Projects } from './components/Projects.jsx';
import { ProjectDialog } from './components/ProjectDialog.jsx';
import { Company } from './components/Company.jsx';
import { Services } from './components/Services.jsx';
import { Footer } from './components/Footer.jsx';
import { useCatalog } from './hooks/useCatalog.js';
import { useProjectReader } from './hooks/useProjectReader.js';

export function App() {
  const [menu, setMenu] = useState(false);
  const [clean, setClean] = useState(false);
  const portfolio = useRef(null);
  const catalog = useCatalog();
  const { selected, openProject, nextProject, closeProject } = useProjectReader(catalog.projects);

  useLayoutEffect(() => {
    if (!clean) return;
    document.body.classList.add('clean');
    window.scrollTo({ top: 0, behavior: 'instant' });
    function escape(event) {
      if (event.key === 'Escape') {
        setClean(false);
        document.querySelector('.clean-view')?.focus({ preventScroll: true });
      }
    }
    document.addEventListener('keydown', escape);
    return () => {
      document.body.classList.remove('clean');
      document.removeEventListener('keydown', escape);
    };
  }, [clean]);

  useEffect(() => {
    // The browser may have tried to follow the fragment before React mounted.
    const id = location.hash.slice(1);
    if (['projects', 'company', 'services', 'contact'].includes(id)) {
      document.getElementById(id).scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  return (
    <>
      <IconSymbols />
      <Header clean={clean} open={menu} onMenu={setMenu} />
      <main inert={menu}>
        <Journey portfolioRef={portfolio} clean={clean} onClean={setClean} />
        <Projects sectionRef={portfolio} catalog={catalog} openProject={openProject} clean={clean} />
        <Company clean={clean} />
        <Services projects={catalog.projects} openProject={openProject} clean={clean} />
      </main>
      <Footer inert={menu || clean} />
      {selected && <ProjectDialog project={selected} onNext={nextProject} onClose={closeProject} />}
    </>
  );
}
