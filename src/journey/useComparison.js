import { useLayoutEffect, useRef, useState } from 'react';

const limit = (value, min = 0, max = 100) => Math.min(max, Math.max(min, value));
const defaultSplit = () => (matchMedia('(max-width: 680px)').matches ? 81 : 73);

export function useComparison(cover, split) {
  const [percent, setPercent] = useState(defaultSplit);
  const [width, setWidth] = useState(document.documentElement.clientWidth);
  const [dragging, setDragging] = useState(false);
  const pointer = useRef(null);
  const touched = useRef(false);
  const frame = useRef(0);

  function update(value) {
    split.current = limit(value);
    setPercent(split.current);
  }
  function stop() {
    touched.current = true;
    cancelAnimationFrame(frame.current);
  }
  function animate(end, duration = 750) {
    cancelAnimationFrame(frame.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      update(end);
      return;
    }
    const from = split.current;
    const start = performance.now();
    function draw(now) {
      const t = limit((now - start) / duration, 0, 1);
      update(from + (end - from) * (1 - (1 - t) ** 4));
      if (t < 1) frame.current = requestAnimationFrame(draw);
    }
    frame.current = requestAnimationFrame(draw);
  }
  function choose(end) {
    stop();
    animate(end);
  }
  function toggle() {
    const value = split.current;
    choose(value >= 95 || value <= 5 ? defaultSplit() : value > 50 ? 0 : 100);
  }

  useLayoutEffect(() => {
    let disposed = false;
    const element = cover.current;
    const small = matchMedia('(max-width: 680px)');
    function measure() {
      setWidth(element.clientWidth);
      if (!touched.current) {
        cancelAnimationFrame(frame.current);
        update(defaultSplit());
      }
    }
    measure();
    window.addEventListener('resize', measure);
    const images = Array.from(element.querySelectorAll('img'));
    Promise.all(images.map((img) => img.decode()))
      .then(() => {
        if (
          disposed ||
          touched.current ||
          window.scrollY > 50 ||
          matchMedia('(prefers-reduced-motion: reduce)').matches
        )
          return;
        update(small.matches ? 53 : 39);
        animate(defaultSplit(), 1550);
      })
      .catch(() => {
        /* Keep the initial split if an image could not be decoded. */
      });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame.current);
      window.removeEventListener('resize', measure);
    };
  }, [cover, split]);

  function begin(event) {
    if (event.button !== 0 || !event.isPrimary || pointer.current) return;
    stop();
    event.currentTarget.setPointerCapture(event.pointerId);
    pointer.current = { id: event.pointerId, x: event.clientX, start: split.current, moved: false };
  }
  function move(event) {
    const drag = pointer.current;
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (Math.abs(dx) < 3 && !drag.moved) return;
    drag.moved = true;
    setDragging(true);
    update(drag.start + (100 * dx) / width);
  }
  function finish(event) {
    const drag = pointer.current;
    if (drag?.id !== event.pointerId) return;
    pointer.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!drag.moved && event.type === 'pointerup') toggle();
    else if (split.current < 6 || split.current > 94) animate(split.current < 6 ? 0 : 100, 230);
  }
  function onKeyDown(event) {
    const step = event.shiftKey ? 10 : 2;
    const value = split.current;
    const keys = {
      ArrowLeft: value - step,
      ArrowRight: value + step,
      ArrowUp: value + step,
      ArrowDown: value - step,
      Home: 0,
      End: 100,
      PageUp: value + 10,
      PageDown: value - 10,
    };
    if (Object.hasOwn(keys, event.key)) {
      event.preventDefault();
      stop();
      update(keys[event.key]);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  }

  const x = (width * percent) / 100;
  const radius = Math.max(width <= 680 ? 32 : 37, Math.min(50, width * 0.036));
  const bias = limit(x, radius, width - radius) - x;
  const parked = touched.current && percent < (width <= 860 ? 61 : 54);
  return {
    percent,
    bias,
    choose,
    edge: percent < 6 ? 'left' : percent > 94 ? 'right' : '',
    classes: [
      'hero',
      dragging && 'dragging',
      parked && 'parked',
      (x < 320 || width - x < 213) && 'hide-legend',
    ]
      .filter(Boolean)
      .join(' '),
    events: {
      onKeyDown,
      onPointerDown: begin,
      onPointerMove: move,
      onPointerUp: finish,
      onPointerCancel: finish,
      onLostPointerCapture: finish,
    },
  };
}
