import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fetchCatalog, validateCatalog, projectIdFromHash, selectProjects } from '../src/services/catalog.js';
import { chapterAt, chapters } from '../src/journey/chapters.js';
import { waypoints } from '../src/journey/paths.js';
import { layers, cutAt } from '../src/journey/construction.js';
import { playDuration, storyAt, travelAt } from '../src/journey/timing.js';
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

test('only the frame gets extra scroll time, with a completed floor before the upper columns', () => {
  const elapsed = (a, b) => (travelAt(b) - travelAt(a)) * playDuration;
  for (const [i, chapter] of chapters.entries()) {
    const end = chapters[i + 1]?.start ?? 1;
    const original = (end - chapter.start) * 20500;
    const duration = elapsed(chapter.start, end);
    if (i === 1) assert(duration > original * 1.5 && duration < original * 1.6);
    else assert(Math.abs(duration - original) < 0.001);
  }
  assert(elapsed(layers.balcony.end, layers.upperRear.start) >= 650);
  for (let i = 0; i <= 1000; i++) {
    const p = i / 1000;
    if (i) assert(travelAt(p) > travelAt((i - 1) / 1000));
    assert(Math.abs(storyAt(travelAt(p)) - p) < 1e-9);
  }
  assert.equal(storyAt(0), 0);
  assert.equal(storyAt(1), 1);
});

test('the two wings stand open at the structure marker and the finishes accumulate afterwards', () => {
  const [design, structure, pipes, cooling, lighting, handover] = chapters;
  const { footings, base, ground, beams, balcony, upper, roof, terrace, masonry, glazing } = layers;
  const sequence = [footings, base, ground, beams, balcony, upper, roof];
  for (const [i, layer] of sequence.entries()) {
    if (i) assert(layer.start > sequence[i - 1].start);
    assert.equal(cutAt(layer, design.at), layer.from);
    assert.equal(cutAt(layer, structure.at), layer.to);
    assert.equal(cutAt(layer, pipes.at), layer.to);
  }
  for (const finish of [terrace, masonry, glazing]) {
    assert.equal(cutAt(finish, pipes.at), finish.from);
    assert.equal(cutAt(finish, lighting.at), finish.to);
  }
  assert.equal(cutAt(terrace, cooling.at), terrace.to);
  assert.equal(cutAt(masonry, cooling.at), masonry.to);
  assert.equal(cutAt(glazing, cooling.at), glazing.from);
  for (const layer of Object.values(layers)) {
    assert(layer.start < layer.end);
    const midpoint = cutAt(layer, (layer.start + layer.end) / 2);
    assert(Math.abs(midpoint - (layer.from + layer.to) / 2) < 0.001);
    assert.equal(cutAt(layer, handover.at), layer.to);
  }
});

test('the light rises with the leading edge of each storey', () => {
  for (const [layer, start, end] of [[layers.ground, 0.256, 0.268], [layers.upper, 0.315, 0.329]]) {
    const points = waypoints.filter(([p]) => p >= start && p <= end);
    assert(points.length >= 2);
    for (const [p, x, y] of points) {
      assert.equal(x, points[0][1]);
      assert(Math.abs(cutAt(layer, p) - y) < 6);
    }
  }
});

test('the light stays on the Olive Court sheet and meets each system at its entry point', () => {
  const entries = [[730, 314], [1057, 737], [1057, 737], [1057, 737], [1177, 196], [1171, 740]];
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
