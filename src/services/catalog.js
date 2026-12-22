// Public portfolio contract. A CMS-specific adapter can map its response here.
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const translated = (value) =>
  ['el', 'en'].every((key) => typeof value?.[key] === 'string' && value[key].trim().length > 0);

function validImage(src) {
  if (typeof src !== 'string') return false;
  if (/^\/?images\/[a-zA-Z0-9_/-]+\.(?:png|webp|jpe?g|avif)$/i.test(src)) return true;
  try {
    const url = new URL(src);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function validateCatalog(data) {
  const { categories, projects } = data ?? {};
  if (
    !categories?.all ||
    !Array.isArray(projects) ||
    !projects.length ||
    Object.entries(categories).some(([key, name]) => !slug.test(key) || !translated(name))
  ) {
    throw new TypeError('Expected bilingual categories and a list of projects.');
  }
  const ids = new Set();
  for (const project of projects) {
    const { id, tag, photos, location } = project;
    if (
      typeof id !== 'string' ||
      !slug.test(id) ||
      ids.has(id) ||
      typeof tag !== 'string' ||
      tag === 'all' ||
      !Object.hasOwn(categories, tag)
    ) {
      throw new TypeError('Missing or duplicate project ID, or invalid category.');
    }
    ids.add(id);
    if (
      !['title', 'type', 'place', 'role', 'about'].every((key) => translated(project[key])) ||
      (location != null && !translated(location))
    ) {
      throw new TypeError('Incomplete bilingual text for ' + id);
    }
    if (!Array.isArray(photos) || !photos.every((photo) => validImage(photo?.src) && translated(photo.alt))) {
      throw new TypeError('Invalid photo for ' + id);
    }
  }
  return { categories, projects };
}

export async function fetchCatalog(url, signal) {
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal,
  });
  if (!response.ok) throw new Error('Project feed returned ' + response.status);
  return validateCatalog(await response.json());
}

export function selectProjects(projects, view, category) {
  if (view === 'featured') return projects.filter((item) => item.photos.length);
  return category === 'all' ? projects : projects.filter((item) => item.tag === category);
}

export function projectIdFromHash(hash) {
  return /^#project\/([a-z0-9-]+)$/.exec(hash)?.[1] ?? null;
}
