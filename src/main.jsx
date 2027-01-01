import './db/sqlite.js';
import './utils/themes.js';
import './utils/tauriBridge.js';
import './styles/app.css';
import './styles/ds.css';
import { initCurrencyStyle } from './engine/currency.js';
initCurrencyStyle();
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
