import { lazy, Suspense, useState } from 'react';
import './App.css';

const MetricsRemote = lazy(() => import('vite_remote/Button'));
const SlugRemote = lazy(() => import('vite_webpack/Image'));
const FingerprintRemote = lazy(() => import('vite_rspack/Image'));

const initialPayload = 'Module Federation lets independently deployed applications share UI at runtime.';

function RemoteFallback({ name }: { name: string }) {
  return <div className="remote-fallback">Loading {name} remote…</div>;
}

function App() {
  const [payload, setPayload] = useState(initialPayload);

  return (
    <main>
      <nav>
        <strong>Federation Lab</strong>
        <span>Runtime composition demo</span>
        <a href="https://github.com/acoyfellow/zephyr-lab" target="_blank" rel="noreferrer">Source ↗</a>
      </nav>

      <header className="intro">
        <p className="kicker">Module Federation, made visible</p>
        <h1>One host. Three remote applications.</h1>
        <p className="summary">
          The host owns a text payload. Three separately built and deployed React components receive that payload as a prop and process it in the browser.
        </p>
      </header>

      <section className="payload-panel" aria-labelledby="payload-heading">
        <div className="panel-heading">
          <div>
            <span className="step">Host application</span>
            <h2 id="payload-heading">Shared payload</h2>
          </div>
          <button type="button" onClick={() => setPayload(initialPayload)}>Reset example</button>
        </div>
        <textarea
          value={payload}
          onChange={(event) => setPayload(event.target.value)}
          aria-label="Payload sent to every remote"
          rows={3}
        />
        <div className="payload-footer">
          <span>{payload.length} characters</span>
          <span>Passed to each remote as <code>value</code></span>
        </div>
      </section>

      <div className="flow-label"><span>Runtime boundary</span></div>

      <section className="remote-grid" aria-label="Federated remote applications">
        <article className="remote-card vite-card">
          <div className="remote-heading">
            <div><span className="step">Remote 01</span><h2>Text metrics</h2></div>
            <strong>Vite</strong>
          </div>
          <Suspense fallback={<RemoteFallback name="Vite" />}><MetricsRemote value={payload} /></Suspense>
          <footer>Module: <code>vite_remote/Button</code></footer>
        </article>

        <article className="remote-card webpack-card">
          <div className="remote-heading">
            <div><span className="step">Remote 02</span><h2>Slug generator</h2></div>
            <strong>Webpack</strong>
          </div>
          <Suspense fallback={<RemoteFallback name="Webpack" />}><SlugRemote value={payload} /></Suspense>
          <footer>Module: <code>vite_webpack/Image</code></footer>
        </article>

        <article className="remote-card rspack-card">
          <div className="remote-heading">
            <div><span className="step">Remote 03</span><h2>Payload fingerprint</h2></div>
            <strong>Rspack</strong>
          </div>
          <Suspense fallback={<RemoteFallback name="Rspack" />}><FingerprintRemote value={payload} /></Suspense>
          <footer>Module: <code>vite_rspack/Image</code></footer>
        </article>
      </section>

      <section className="explanation">
        <h2>What this demonstrates</h2>
        <div>
          <p><strong>Independent builds</strong>Each card comes from a different application and bundler.</p>
          <p><strong>Runtime loading</strong>The host fetches remote modules when the page loads.</p>
          <p><strong>A shared contract</strong>All remotes accept the same typed <code>value</code> prop.</p>
          <p><strong>Independent deployment</strong>Zephyr deploys and resolves each remote without hardcoding production URLs.</p>
        </div>
      </section>
    </main>
  );
}

export default App;
