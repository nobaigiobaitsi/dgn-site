import { useEffect, useState } from 'react';
import localCatalog from '../data/projects.json';
import { fetchCatalog } from '../services/catalog.js';
import { isStandalone } from '../services/media.js';

const endpoint = !isStandalone && import.meta.env.VITE_PROJECTS_URL?.trim();

export function useCatalog() {
  const [catalog, setCatalog] = useState(localCatalog);

  useEffect(() => {
    if (!endpoint) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    fetchCatalog(endpoint, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setCatalog(data);
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.warn('DGN is using the local project catalog.', error.message);
        }
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return catalog;
}
