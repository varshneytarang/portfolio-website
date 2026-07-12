import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

// The inline loader is present before the app bundle arrives. Remove it only
// after React has had a chance to paint the journal cover underneath.
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    const loader = document.getElementById('journal-loader');
    if (!loader) return;

    loader.classList.add('journal-loader--exit');
    window.setTimeout(() => loader.remove(), 400);
  });
});
