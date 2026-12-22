import { renderToStaticMarkup } from 'react-dom/server';
import { LocaleProvider } from './Locale.jsx';
import { App } from './App.jsx';

export const render = () =>
  renderToStaticMarkup(
    <LocaleProvider>
      <App />
    </LocaleProvider>,
  );
