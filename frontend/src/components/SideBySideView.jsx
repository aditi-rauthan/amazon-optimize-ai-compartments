import React from 'react';

export default function SideBySideView({ original, optimized }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
      <div>
        <h3>Original</h3>
        <h4>{original.title}</h4>
        <ul>{(original.bullets || []).map((b,i) => <li key={i}>{b}</li>)}</ul>
        <p style={{ whiteSpace: 'pre-wrap' }}>{original.description}</p>
      </div>

      <div>
        <h3>Optimized</h3>
        <h4>{optimized.title || '—'}</h4>
        <ul>{(optimized.bullets || []).map((b,i) => <li key={i}>{b}</li>)}</ul>
        <p style={{ whiteSpace: 'pre-wrap' }}>{optimized.description}</p>
        <p><strong>Keyword suggestions:</strong> {(optimized.keywords || []).join(', ')}</p>
      </div>
    </div>
  );
}
