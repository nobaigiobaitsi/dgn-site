// The optional portable HTML contains the same files as the Vite public folder.
const resources = document.getElementById('dgn-assets');
const embedded = resources ? JSON.parse(resources.textContent) : null;

export const isStandalone = Boolean(embedded);

export function media(file) {
  if (embedded?.[file]) return embedded[file];
  if (/^(https:\/\/|\/)/i.test(file)) return file;
  // Prerendered pages in a subfolder set data-root to reach the shared files.
  return import.meta.env.BASE_URL + (document.documentElement.dataset.root ?? '') + file;
}
