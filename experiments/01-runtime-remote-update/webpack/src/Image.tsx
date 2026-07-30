import React from 'react';
import './index.scss';

type SlugGeneratorProps = {
  value?: string;
};

const SlugGenerator = ({ value = '' }: SlugGeneratorProps) => {
  const slug = value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return (
    <div className="slug-remote">
      <span className="processor-release">Release webpack-r1</span>
      <span className="output-label">Output</span>
      <code>{slug || 'empty-payload'}</code>
      <p>Normalized and generated inside the Webpack remote.</p>
    </div>
  );
};

export default SlugGenerator;
