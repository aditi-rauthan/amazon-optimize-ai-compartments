import React, { useState } from 'react';

export default function ASINForm({ onOptimize }) {
  const [asin, setAsin] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!asin) return;
    setLoading(true);
    try {
      await onOptimize(asin.trim());
      setAsin('');
    } catch (e) {
      alert('Error: ' + (e.message || e.response?.data?.error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: '0.5rem' }}>
      <input value={asin} onChange={e => setAsin(e.target.value)} placeholder="Enter ASIN (e.g., B08...)" />
      <button type="submit" disabled={loading}>{loading ? 'Working...' : 'Optimize'}</button>
    </form>
  );
}
