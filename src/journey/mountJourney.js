import { chapters, chapterAt } from './chapters.js';
import { clamp, part, mix, ease, opacity, put, make, makeTrack, glint, flare, prepareTextures } from './svg.js';
import { playDuration, storyAt, travelAt } from './timing.js';
import { createArtwork } from './artwork.js';
import { waypoints } from './paths.js';
import { createScore } from './sound.js';

// React owns the controls and content. This controller updates the precise
// scroll position of the artwork without re-rendering the app on each frame.
// All visual queries are scoped to the two sections passed by the component.
export function mountJourney({ journey, portfolio, split, onPlayback, onSound }) {
  const $ = (selector, root = journey) => root.querySelector(selector);
  const $$ = (selector, root = journey) => Array.from(root.querySelectorAll(selector));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pin = $('.journey-pin'),
    cover = $('#cover'),
    stage = $('#construction');
  const drawing = $('#elevation'),
    topFade = $('.bp-top'),
    baseFade = $('.bp-base'),
    leftFade = $('.bp-left'),
    light = $('.film-light'),
    lead = $('#project-bridge', portfolio);
  const start = $('.start-film'),
    rail = $('.slider-rail');
  const play = $('.film-play'),
    markers = $$('.film-strip button'),
    sonic = $('#sonic');
  const copy = $('.film-copy'),
    controls = $('.film-controls');
  const featured = $('#featured', portfolio);
  const controller = new AbortController();
  const { signal } = controller;

  let active = -1,
    shown = false,
    playing = false,
    seeking = null;
  let width = 0,
    height = 0,
    span = 1,
    y = 0,
    pos = 0,
    frame = 0,
    lastTime = 0,
    layoutDirty = true;
  let playPosition = 0,
    sheetScale = 1,
    playEnd = 0;
  let lastP = -1,
    lastExit = -1,
    lastState = '';
  let sound = null,
    playingSound = false;
  function toggleSound(enabled) {
    if (playingSound === enabled) return;
    playingSound = enabled;
    onSound(enabled);
    if (enabled) {
      sound ??= createScore();
      sound.chord(Math.max(0, active));
    }
    sound?.enable(enabled);
  }

  prepareTextures(drawing, copy);
  const artwork = createArtwork(drawing);

  // Match the cover crop before pulling back to the construction drawing.
  function framing(p) {
    const portrait = width / height < 1.17 || (width <= 680 && height > 545);
    const s0 = Math.max(Math.min(width, 2 * height) / 1672, height / 941);
    const anchor = width >= 2 * height ? 1 : width <= 680 ? 0.675 : width <= 1020 ? 0.58 : 0.6;
    const x0 = (width - 1672 * s0) * anchor;
    const water = ease(0.366, 0.455, p) * (1 - ease(0.516, 0.594, p));
    // Keep the footings above the control strip, then follow the columns up.
    const foundation = ease(0.197, 0.246, p) * (1 - ease(0.255, 0.35, p));
    let s, x, y;
    if (portrait) {
      if (width <= 680) {
        // The pavilion's footings start at x=0. Keep the whole sheet in
        // frame on phones, including the pool and the final photograph.
        s = width / 1672;
        x = 0;
      } else {
        const wings = ease(0.198, 0.296, p) * (1 - ease(0.366, 0.455, p));
        s = Math.min(width / (1040 + 210 * wings + 145 * water), (height * (0.595 - 0.052 * water)) / 941);
        const focus = 1100 - 105 * wings - 57 * water;
        x = clamp(width * 0.5 - focus * s, Math.min(0, width - 1672 * s), Math.max(0, width - 1672 * s));
      }
      const compact = height < 750 && width <= 895;
      y = height * ((compact ? 0.318 : 0.35) - 0.032 * water - 0.068 * foundation) - s * 460;
    } else {
      s = Math.min(width / 1612, height / 928);
      x = width - 1672 * s;
      if (x < 0) x *= 0.58;
      const reflection = ease(0.9, 0.99, p);
      y = (height - 941 * s) * 0.49 + height * (0.034 - 0.15 * foundation - 0.117 * water - 0.062 * reflection);
    }
    const u = ease(0.058, 0.148, p);
    return { s: mix(s0, s, u), x: mix(x0, x, u), y: mix(0, y, u) };
  }
  function positionSheet(p) {
    const f = framing(p);
    const water = ease(0.366, 0.435, p) * (1 - ease(0.514, 0.578, p));
    const landscape = width / height >= 1.17 && (width > 680 || height <= 545);
    copy.style.translate = '0 ' + -water * (landscape ? 0.208 : 0) * height + 'px';
    copy.style.setProperty('--water', water.toFixed(3));
    light.style.setProperty('--water', water.toFixed(3));
    // Keep the sheet at one layout size. Camera moves are composited transforms.
    drawing.style.transform = `translate3d(${f.x}px,${f.y}px,0) scale(${f.s / sheetScale})`;
    const gap = height - f.y - 941 * f.s;
    topFade.style.transform = 'scaleY(' + clamp((f.y * 10) / height) + ')';
    leftFade.style.transform = 'scaleX(' + clamp((f.x * 150) / (28 * width)) + ')';
    baseFade.style.transform = 'scaleY(' + clamp((gap * 170) / (21 * height), 0, 1 - 11 * water / 21) + ')';
  }
  let bridge;
  function routeToProjects() {
    const area = portfolio.getBoundingClientRect();
    const relative = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - area.left, y: height + r.top - area.top, w: r.width, h: r.height };
    };
    const h = relative($('h2', portfolio)),
      gutter = h.x * 0.5;
    const cards = featured.hidden ? [] : $$('.project-card', portfolio);
    const items = cards.map(relative);
    // In a multi-row desktop catalog only the introductory row needs a light branch.
    if (items[1]?.y === items[0]?.y) items.splice(3);
    const stacked = items.length > 1 && items[1].y > items[0].y + 10;
    // Continue from the very last point in the water, at the same camera scale.
    const [, endX, endY] = waypoints.at(-1);
    const f = framing(1),
      x = f.x + endX * f.s,
      top = f.y + endY * f.s;
    const mid = h.y + h.h * 0.55;
    const pts = [
      [0, x, top],
      [0.255, x, height + 30],
      [0.526, gutter, height + 30],
      [0.61, gutter, mid],
    ];
    const taps = [];
    if (stacked) {
      items.forEach((rect, i) => {
        const time = 0.765 + (rect.y - items[0].y) / height;
        const cy = rect.y + Math.min(38, rect.h * 0.15);
        pts.push([time, gutter, cy]);
        taps.push([time, gutter, cy, rect.x, cy, cards[i]]);
      });
    } else if (cards.length) {
      const cross = items[0].y - 24;
      pts.push([0.67, gutter, cross]);
      items.forEach((rect, i) => {
        const time = 0.71 + (i * 0.168) / Math.max(1, items.length - 1),
          cx = rect.x + Math.min(rect.w * 0.19, 78);
        pts.push([time, cx, cross]);
        taps.push([time, cx, cross, cx, rect.y, cards[i]]);
      });
    }
    lead.replaceChildren();
    lead.style.top = -height + 'px';
    put(lead, { width, height: Math.ceil(pts.at(-1)[2] + 75) });
    const path = makeTrack(lead, pts, 0.77),
      cursor = glint(lead, false);
    const sockets = taps.map(([time, x1, y1, x2, y2, card]) => {
      const node = make(lead, 'g');
      const branch = make(node, 'path', {
        d: 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2,
        stroke: '#ffb56f',
        'stroke-width': 1.6,
        pathLength: 1,
        'stroke-dasharray': 1,
      });
      flare(node, x1, y1, 16);
      make(node, 'circle', { cx: x1, cy: y1, r: 3.4, fill: '#ffe7bd' });
      return (q) => {
        const u = ease(time - 0.012, time + 0.031, q);
        branch.style.strokeDashoffset = 1 - u;
        opacity(node, u * (1 - 0.5 * ease(time + 0.1, time + 0.4, q)));
        card.style.setProperty('--linked', String(u));
      };
    });
    const finish = pts.at(-1)[0];
    bridge = (q) => {
      const visible = q > 0;
      lead.style.visibility = visible ? 'visible' : 'hidden';
      if (visible) {
        const head = path.render(q, Math.min(width * 0.91, 730));
        cursor.setAttribute(
          'transform',
          'translate(' + head.x + ' ' + head.y + ') scale(' + mix(f.s, 0.67, ease(0, 0.1, q)) + ')',
        );
        opacity(cursor, 1 - ease(finish + 0.03, finish + 0.14, q));
        opacity(path.g, 1 - 0.86 * ease(finish + 0.01, finish + 0.17, q));
      }
      sockets.forEach((show) => show(q));
    };
  }
  function resize() {
    const previous = span;
    width = pin.clientWidth;
    height = pin.clientHeight;
    span = Math.max(1, journey.offsetHeight - height);
    if (playing && previous > 1) playPosition *= span / previous;
    playEnd = span + height - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 72);
    sheetScale = framing(0.17).s;
    drawing.style.width = 1672 * sheetScale + 'px';
    drawing.style.height = 941 * sheetScale + 'px';
    routeToProjects();
    lastP = lastExit = -1;
    layoutDirty = false;
  }
  function captions(p) {
    const next = chapterAt(p);
    const state = playing ? 'pause' : p > 0.983 ? 'replay' : 'play';
    if (next !== active || state !== lastState) {
      if (next !== active && active >= 0 && shown && !motion.matches && copy.animate) {
        copy.getAnimations().forEach((animation) => animation.cancel());
        copy.animate(
          [
            { opacity: 0.32, transform: 'translateY(7px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 270, easing: 'ease-out' },
        );
      }
      active = next;
      lastState = state;
      onPlayback({ active, state });
      if (playingSound) sound.chord(active);
    }
    if (p === lastP) return;
    markers.forEach((button, i) => {
      const end = chapters[i + 1]?.start ?? 1;
      const value = part(chapters[i].start, end, p);
      if (lastP < 0 || value !== part(chapters[i].start, end, lastP))
        button.style.setProperty('--progress', value * 100 + '%');
    });
  }

  const floor = $('.hero-floor');
  function paint(p, q) {
    const interactive = p > 0.06 && q < 0.105;
    if (interactive !== shown) {
      const onCover = cover.contains(document.activeElement);
      const onControls = controls.contains(document.activeElement);
      shown = interactive;
      if (onCover && shown) {
        stage.inert = false;
        stage.setAttribute('aria-hidden', 'false');
        play.focus({ preventScroll: true });
      } else if (onControls && !shown) {
        if (p < 0.06) {
          cover.inert = false;
          cover.setAttribute('aria-hidden', 'false');
          start.focus({ preventScroll: true });
        } else if (!playing) {
          $('.mode button[aria-pressed=true]', portfolio).focus({ preventScroll: true });
        }
      }
      stage.inert = !shown;
      if (!shown) toggleSound(false);
    }
    captions(p);
    if (p === lastP && q === lastExit) return;
    const reduced = motion.matches && !playing;
    if (p !== lastP) {
      const f = reduced ? (p <= 0.06 ? 0 : chapters[active].at) : p;
      if (p < 0.1 || lastP < 0.1) {
        if (p > 0) cover.style.setProperty('--takeover', split.current * (1 - ease(0.001, 0.075, f)) + '%');
        else cover.style.removeProperty('--takeover');
        opacity(cover, 1 - ease(0.023, 0.093, f));
        opacity(rail, 1 - ease(0.001, 0.065, f));
        opacity(floor, 1 - ease(0.001, 0.045, f));
      }
      if (lastP < 0 || (p > 0.06) !== (lastP > 0.06)) cover.inert = p > 0.06;
      if (lastP < 0 || (p >= 0.095) !== (lastP >= 0.095))
        cover.setAttribute('aria-hidden', String(p >= 0.095));
      positionSheet(f);
      artwork.render(f);
    }
    document.body.classList.toggle('filming', p > 0.038 && q < 0.62);
    const hidden = p < 0.003 || q > 0.985;
    if (lastP < 0 || hidden !== (lastP < 0.003 || lastExit > 0.985))
      stage.setAttribute('aria-hidden', String(hidden));
    const enter = ease(0.057, 0.107, p);
    opacity(copy, enter * (1 - ease(0, width <= 680 ? 0.102 : 0.205, q)));
    opacity(controls, enter * (1 - ease(0.015, 0.105, q)));
    if (q > 0 || (lastExit > 0 && p === 1)) artwork.exit(q);
    if (q !== lastExit) bridge(reduced ? (q > 0.25 ? 4 : 0) : q);
    lastP = p;
    lastExit = q;
  }
  // Manual input always owns native page scrolling. Playback and chapter
  // buttons use the same positions and stop immediately on wheel or touch.
  function queue() {
    if (!signal.aborted && !frame) frame = requestAnimationFrame(tick);
  }
  function reflow() {
    layoutDirty = true;
    queue();
  }
  function stop() {
    if (!seeking && !playing) return;
    seeking = null;
    playing = false;
    queue();
  }
  function seek(target) {
    stop();
    seeking = {
      from: window.scrollY / span,
      target: travelAt(target),
      time: 0,
      duration: motion.matches ? 0 : 650,
    };
    queue();
  }
  function run() {
    if (playing) {
      stop();
      return;
    }
    seeking = null;
    playing = true;
    lastTime = 0;
    const replay = window.scrollY >= span * travelAt(0.983);
    playPosition = replay ? span * travelAt(0.066) : window.scrollY;
    if (replay) window.scrollTo({ top: playPosition, behavior: 'instant' });
    queue();
  }
  function tick(now) {
    const dt = lastTime ? clamp(now - lastTime, 0, 50) : 16;
    lastTime = now;
    frame = 0;
    if (layoutDirty) resize();
    if (seeking) {
      const s = seeking;
      s.time += dt;
      y = mix(s.from, s.target, s.duration ? ease(0, s.duration, s.time) : 1) * span;
      if (s.time >= s.duration) seeking = null;
      window.scrollTo({ top: y, behavior: 'instant' });
    } else if (playing) {
      y = playPosition = Math.min(
        playEnd,
        playPosition + dt * (playPosition < span ? span / playDuration : height / 3500),
      );
      window.scrollTo({ top: y, behavior: 'instant' });
      if (y >= playEnd - 0.6) {
        playing = false;
        if (controls.contains(document.activeElement) || document.activeElement === document.body)
          $('.mode button[aria-pressed=true]', portfolio).focus({ preventScroll: true });
      }
    } else y = window.scrollY;
    const target = clamp(y / span),
      q = clamp((y - span) / height, 0, 12);
    const diff = Math.abs(target - pos);
    if (!motion.matches && !playing && !seeking && y < span && y > 0 && diff > 0.00012 && diff < 0.26) {
      pos = mix(pos, target, 1 - Math.exp(-dt / 57));
    } else pos = target;
    paint(storyAt(pos), q);
    if (playing || seeking || pos !== target) queue();
    else lastTime = 0;
  }
  const passive = { passive: true, signal };
  window.addEventListener('scroll', queue, passive);
  window.addEventListener('wheel', stop, passive);
  window.addEventListener('touchmove', stop, passive);
  window.addEventListener(
    'pointerdown',
    (event) => {
      if (!play.contains(event.target) && !sonic.contains(event.target)) stop();
    },
    passive,
  );
  window.addEventListener(
    'keydown',
    (event) => {
      if (
        ['Escape', 'Home', 'End', 'ArrowUp', 'ArrowDown', 'PageDown', 'PageUp', 'Tab'].includes(event.key) ||
        (event.key === ' ' && !event.target.closest('button'))
      )
        stop();
    },
    { signal },
  );
  document.addEventListener(
    'click',
    (event) => {
      if (event.target.closest('a, .menu')) stop();
    },
    { signal },
  );
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden) {
        stop();
        toggleSound(false);
      }
    },
    { signal },
  );
  window.addEventListener('resize', reflow, { signal });
  window.addEventListener('pageshow', reflow, { signal });
  motion.addEventListener('change', reflow, { signal });
  document.fonts.ready.then(reflow);
  const observer = new MutationObserver(reflow);
  observer.observe(featured, { attributes: true, attributeFilter: ['hidden'], childList: true });
  const sizes = new ResizeObserver(reflow);
  [pin, $('.section-top', portfolio), featured].forEach((el) => sizes.observe(el));
  reflow();

  return {
    run,
    seek,
    reflow,
    toggleSound: () => toggleSound(!playingSound),
    dispose() {
      controller.abort();
      observer.disconnect();
      sizes.disconnect();
      cancelAnimationFrame(frame);
      sound?.dispose();
      copy.getAnimations().forEach((animation) => animation.cancel());
      document.body.classList.remove('filming');
      artwork.dispose();
      lead.replaceChildren();
    },
  };
}
