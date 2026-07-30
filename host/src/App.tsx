import { lazy, Suspense, useMemo, useState } from 'react';
import './App.css';

const PulseRemote = lazy(() => import('vite_remote/Button'));
const ForecastRemote = lazy(() => import('vite_webpack/Image'));
const AtmosphereRemote = lazy(() => import('vite_rspack/Image'));

const moods = ['Focus', 'Explore', 'Create'] as const;

function RemoteFallback({ label }: { label: string }) {
  return (
    <div className="remote-fallback">
      <span />
      Connecting to {label}
    </div>
  );
}

function App() {
  const [moodIndex, setMoodIndex] = useState(1);
  const currentTime = useMemo(
    () => new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit' }).format(new Date()),
    [],
  );

  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="#top" aria-label="Zephyr home">
          <span className="brand-mark">Z</span>
          <span>zephyr</span>
        </a>
        <div className="nav-status"><span /> 3 remotes online</div>
        <a className="nav-link" href="https://docs.zephyr-cloud.io/" target="_blank" rel="noreferrer">Docs ↗</a>
      </nav>

      <section className="hero" id="top">
        <div className="eyebrow">A federated digital atmosphere</div>
        <h1>Catch the signal.<br /><em>Shape the weather.</em></h1>
        <p className="hero-copy">One playful dashboard, composed live from three independently built and deployed micro-frontends.</p>
        <div className="hero-actions">
          <button className="primary-action" onClick={() => setMoodIndex((moodIndex + 1) % moods.length)}>
            Shift to {moods[(moodIndex + 1) % moods.length]}
          </button>
          <div className="mood-readout"><span>Current mode</span>{moods[moodIndex]}</div>
        </div>
      </section>

      <section className="federation-grid" aria-label="Federated modules">
        <article className="module module-vite">
          <header><span>01</span><div><strong>Pulse</strong><small>Vite remote</small></div><i /></header>
          <Suspense fallback={<RemoteFallback label="Vite" />}><PulseRemote /></Suspense>
        </article>
        <article className="module module-webpack">
          <header><span>02</span><div><strong>Forecast</strong><small>Webpack remote</small></div><i /></header>
          <Suspense fallback={<RemoteFallback label="Webpack" />}><ForecastRemote /></Suspense>
        </article>
        <article className="module module-rspack">
          <header><span>03</span><div><strong>Atmosphere</strong><small>Rspack remote</small></div><i /></header>
          <Suspense fallback={<RemoteFallback label="Rspack" />}><AtmosphereRemote /></Suspense>
        </article>
      </section>

      <footer>
        <span>Composed at {currentTime}</span>
        <span>Vite × Webpack × Rspack</span>
        <span>Deployed with Zephyr Cloud</span>
      </footer>
    </main>
  );
}

export default App;
