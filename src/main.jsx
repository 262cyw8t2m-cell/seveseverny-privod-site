import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

/*
 * Migration shell:
 * - the existing v5 gameplay is preserved inside public/legacy-game.html
 * - future live factory scene will be developed as an independent React/Three.js layer
 * - UI and simulation are not redesigned in this migration step
 */
function App() {
  return (
    <main className="app-shell">
      <iframe
        className="legacy-game"
        title="Северный привод — текущая игровая версия"
        src={`${import.meta.env.BASE_URL}legacy-game.html?v=scenario-select-1`}
        allow="fullscreen"
      />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
