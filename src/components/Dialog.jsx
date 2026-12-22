import { useLayoutEffect, useRef } from 'react';
import { useLocale } from '../hooks/useLocale.js';
import { Icon } from './Icons.jsx';

export function Dialog({ id, className, onDismiss, onKeyDown, children, focusKey }) {
  const ref = useRef(null);
  const dismiss = useRef(null);
  const { t } = useLocale();
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  useLayoutEffect(() => {
    dismiss.current.focus({ preventScroll: true });
  }, [focusKey]);

  function handleBackdrop(event) {
    if (event.target !== ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) onDismiss();
  }
  return (
    <dialog
      id={id}
      ref={ref}
      className={className}
      aria-labelledby={id + '-title'}
      onKeyDown={onKeyDown}
      onClick={handleBackdrop}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    >
      <button
        ref={dismiss}
        type="button"
        className="round dismiss"
        aria-label={t('Κλείσιμο', 'Close')}
        onClick={onDismiss}
      >
        <Icon name="x" />
      </button>
      {children}
    </dialog>
  );
}
