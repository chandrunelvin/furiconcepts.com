import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/fonts.css';
import './index.css';

/** Fades out the loading screen in index.html once the app is on screen. */
function BootDone() {
  useEffect(() => {
    const boot = document.getElementById('boot');
    if (!boot) return;
    boot.classList.add('is-done');
    setTimeout(() => boot.remove(), 400);
  }, []);
  return null;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <BootDone />
  </React.StrictMode>
);
