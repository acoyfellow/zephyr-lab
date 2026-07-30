import React from 'react';
import './index.css';

type PayloadFingerprintProps = {
  value?: string;
};

const createFingerprint = (value: string) => {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
};

const PayloadFingerprint = ({ value = '' }: PayloadFingerprintProps) => {
  const bytes = new TextEncoder().encode(value).length;

  return (
    <div className="fingerprint-remote">
      <span className="processor-release">Release rspack-r1</span>
      <span className="fingerprint-label">FNV-1a fingerprint</span>
      <code>{createFingerprint(value)}</code>
      <dl><dt>UTF-8 payload</dt><dd>{bytes} bytes</dd></dl>
      <p>Hashed inside the Rspack remote.</p>
    </div>
  );
};

export default PayloadFingerprint;
