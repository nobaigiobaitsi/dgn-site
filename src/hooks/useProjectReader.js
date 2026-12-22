import { useEffect, useState } from 'react';
import { projectIdFromHash } from '../services/catalog.js';

const readLocation = () => ({
  id: projectIdFromHash(location.hash),
  order: history.state?.dgnOrder,
});

export function useProjectReader(projects) {
  const [route, setRoute] = useState(readLocation);
  const selected = projects.find((project) => project.id === route.id);

  useEffect(() => {
    const onRouteChange = () => setRoute(readLocation());
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  function openProject(id, group = projects) {
    const order = (group.length > 1 ? group : projects).map((project) => project.id);
    history.pushState({ dgnReader: true, dgnOrder: order }, '', '#project/' + id);
    setRoute({ id, order });
  }

  function nextProject() {
    const ids = projects.map((item) => item.id);
    const group = Array.isArray(route.order)
      ? route.order.filter((id) => ids.includes(id))
      : projects.filter((item) => item.photos.length).map((item) => item.id);
    const order = group.includes(route.id) && group.length > 1 ? group : ids;
    const id = order[(order.indexOf(route.id) + 1) % order.length];
    history.replaceState(history.state, '', '#project/' + id);
    setRoute({ id, order });
  }

  function closeProject() {
    setRoute({ id: null });
    if (history.state?.dgnReader) {
      history.back();
    } else {
      history.replaceState(null, '', '#projects');
      document.getElementById('projects').scrollIntoView({ behavior: 'instant' });
    }
  }

  return { selected, openProject, nextProject, closeProject };
}
