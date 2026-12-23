import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fetchCatalog, validateCatalog, projectIdFromHash, selectProjects } from '../src/services/catalog.js';
import { chapterAt, chapters } from '../src/journey/chapters.js';
import { waypoints } from '../src/journey/paths.js';
import { headTags, parseSiteUrl, sitemap } from '../scripts/head.mjs';

const readJson = (file) => JSON.parse(readFileSync(new URL('../src/data/' + file, import.meta.url), 'utf8'));
const catalog = readJson('projects.json');
const { projects } = catalog;

test('all project translations, photos and service examples are valid', () => {
  validateCatalog(catalog);
  for (const project of projects) {
    for (const photo of project.photos) {
      if (!photo.src.startsWith('https://')) {
        const path = '../public/' + photo.src.replace(/^\//, '');
        assert(existsSync(new URL(path, import.meta.url)), 'Missing ' + photo.src);
      }
    }
  }
  for (const service of readJson('services.json')) {
    assert(
      projects.some((p) => p.id === service.exampleId),
      'Missing example ' + service.exampleId,
    );
  }
});

test('photo selection and category filter use the same project list', () => {
  const featured = selectProjects(projects, 'featured');
  assert.deepEqual(
    featured,
    projects.filter((p) => p.photos.length > 0),
  );
  assert.deepEqual(selectProjects(projects, 'archive', 'all'), projects);
  const tagged = Object.keys(catalog.categories)
    .filter((k) => k !== 'all')
    .flatMap((k) => selectProjects(projects, 'archive', k));
  assert.deepEqual(new Set(tagged), new Set(projects));
});

test('deep links round-trip all project IDs', () => {
  for (const { id } of projects) assert.equal(projectIdFromHash('#project/' + id), id);
  for (const hash of ['', '#projects', '#home', '#project/../']) assert.equal(projectIdFromHash(hash), null);
});

test('invalid API records cannot replace the catalog', () => {
  const project = projects[0];
  const check = (changes) => validateCatalog({ ...catalog, projects: [{ ...project, ...changes }] });
  assert.throws(() => validateCatalog({ ...catalog, projects: [project, project] }));
  assert.throws(() => check({ title: { el: 'Μόνο ελληνικά' } }));
  assert.throws(() => check({ tag: 'unknown-category' }));
  assert.throws(() => check({ photos: [{ src: 'file:///photo.jpg', alt: project.title }] }));
  assert.doesNotThrow(() =>
    check({ photos: [{ src: 'https://example.com/photo.jpg', alt: project.title }] }),
  );
});

test('a configured endpoint supplies the public catalog without credentials', async (t) => {
  const request = t.mock.method(globalThis, 'fetch', async () => Response.json(catalog));
  const result = await fetchCatalog('/api/projects', new AbortController().signal);
  assert.deepEqual(result, catalog);
  const [url, options] = request.mock.calls[0].arguments;
  assert.equal(url, '/api/projects');
  assert.equal(options.credentials, 'omit');
});

test('network errors and malformed data reject the update', async (t) => {
  const request = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  await assert.rejects(fetchCatalog('/projects.json'), /503/);
  request.mock.mockImplementation(async () => Response.json({ projects: [] }));
  await assert.rejects(fetchCatalog('/projects.json'), TypeError);
});

test('each chapter can be reached by scrolling or selecting its marker', () => {
  chapters.forEach((chapter, i) => {
    assert.equal(chapterAt(chapter.at), i);
    assert.equal(chapterAt(chapter.start), i);
    assert(chapter.at >= chapter.start && chapter.at <= 1);
  });
  assert.equal(chapterAt(1), chapters.length - 1);
  for (let i = 1; i < waypoints.length; i++) assert(waypoints[i][0] > waypoints[i - 1][0]);
  assert.deepEqual(waypoints.at(-1), [1, 1057, 810]);
});

test('the light stays on the Olive Court sheet and meets each system at its entry point', () => {
  const entries = [[730, 314], [1130, 439], [1057, 737], [1057, 737], [1177, 196], [1171, 740]];
  chapters.forEach(({ start }, i) => {
    const point = waypoints.find(([time]) => time >= start);
    assert.deepEqual(point.slice(1), entries[i]);
  });
  for (const [, x, y] of waypoints) {
    assert(x >= 0 && x <= 1672 && y >= 0 && y <= 941);
  }
  const drawing = readFileSync(new URL('../public/images/draft.svg', import.meta.url), 'utf8');
  assert.match(drawing, /viewBox="0 0 1672 941"/);
});

test('search metadata uses one absolute address per language', () => {
  assert.equal(parseSiteUrl(''), null);
  assert.throws(() => parseSiteUrl('http://example.gr'));
  const site = parseSiteUrl('https://example.gr');
  assert.equal(site, 'https://example.gr/');
  assert(headTags('el', site).includes('rel="canonical" href="https://example.gr/"'));
  assert(headTags('en', site).includes('rel="canonical" href="https://example.gr/en/"'));
  assert(!/canonical|hreflang|og:image/.test(headTags('el', null)));
  const json = headTags('en', site).match(/ld\+json">(.*?)<\/script>/)[1];
  assert.equal(JSON.parse(json).url, site);
  assert.equal(sitemap(site).match(/<loc>/g).length, 2);
});
