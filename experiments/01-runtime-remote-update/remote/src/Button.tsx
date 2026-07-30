import './Button.css';

type TextMetricsProps = {
  value?: string;
};

const TextMetrics = ({ value = '' }: TextMetricsProps) => {
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;
  const lines = value ? value.split(/\r?\n/).length : 0;

  return (
    <div className="metrics-remote">
      <span className="processor-release">Release vite-r2</span>
      <dl>
        <div><dt>Characters</dt><dd>{value.length}</dd></div>
        <div><dt>Words</dt><dd>{words}</dd></div>
        <div><dt>Lines</dt><dd>{lines}</dd></div>
      </dl>
      <p>Computed inside the Vite remote whenever the host payload changes.</p>
    </div>
  );
};

export default TextMetrics;
