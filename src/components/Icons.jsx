export function Icon({ name }) {
  return (
    <svg className="icon" aria-hidden="true">
      <use href={'#' + name} />
    </svg>
  );
}

export function IconSymbols() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="icons" aria-hidden="true">
      <symbol id="grid" viewBox="0 0 24 24">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
      </symbol>
      <symbol id="list" viewBox="0 0 24 24">
        <path d="M2 5h20M2 12h20M2 19h20" />
      </symbol>
      <symbol id="plus" viewBox="0 0 24 24">
        <path d="M12 3v18M3 12h18" />
      </symbol>
      <symbol id="x" viewBox="0 0 24 24">
        <path d="M5 5l14 14M19 5 5 19" />
      </symbol>
      <symbol id="frame" viewBox="0 0 24 24">
        <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />
      </symbol>
      <symbol id="mail" viewBox="0 0 24 24">
        <path d="M2 5h20v14H2zM2 6l10 8L22 6" />
      </symbol>
      <symbol id="copy" viewBox="0 0 24 24">
        <rect x="8" y="8" width="12" height="13" rx="1" />
        <path d="M15 5V3H4v12h2" />
      </symbol>
      <symbol id="cube" viewBox="0 0 24 24">
        <path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10" />
      </symbol>
      <symbol id="plan" viewBox="0 0 24 24">
        <path d="M3 2v20M21 2v20M1 4h22M1 20h22M3 13h7V4m5 16v-7h6" />
      </symbol>
    </svg>
  );
}
