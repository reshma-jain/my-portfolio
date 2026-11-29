import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';
import { getPageMetadata, getStaticPaths } from './content/metadata';
import { getProfile } from './content/loadContent';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export function render(pathname: string) {
  const entry = basename === '/' ? pathname : `${basename}${pathname === '/' ? '/' : pathname}`;
  return renderToString(
    <MemoryRouter basename={basename} initialEntries={[entry]}>
      <App />
    </MemoryRouter>,
  );
}

export { getPageMetadata, getStaticPaths, getProfile };
