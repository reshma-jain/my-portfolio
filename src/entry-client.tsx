import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import './styles.css';

const root = document.getElementById('root');
if (!root) throw new Error('The application root element was not found.');

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
hydrateRoot(
  root,
  <BrowserRouter basename={basename}>
    <App />
  </BrowserRouter>,
);
