import React, { useState } from 'react';
import ASINForm from './components/ASINForm';
import SideBySideView from './components/SideBySideView';
import HistoryList from './components/HistoryList';
import { optimizeASIN, getHistory } from './api';

export default function App() {
  const [current, setCurrent] = useState(null);
  const [history, setHistory] = useState([]);

  async function handleOptimize(asin) {
    const resp = await optimizeASIN(asin);
    setCurrent({ asin, original: resp.original, optimized: resp.optimized });
    const hist = await getHistory(asin);
    setHistory(hist);
  }

  function selectFromHistory(asn) {
    getHistory(asn).then(h => {
      setHistory(h);
      if (h[0]) {
        setCurrent({ asin: asn, original: JSON.parse(h[0].original), optimized: JSON.parse(h[0].optimized) });
      }
    });
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Amazon Listing Optimizer (demo)</h2>
      <ASINForm onOptimize={handleOptimize} />
      <div style={{ marginTop: 20 }}>
        <HistoryList onSelectAsin={selectFromHistory} />
      </div>

      <div style={{ marginTop: 20 }}>
        {current ? <SideBySideView original={current.original} optimized={current.optimized} /> : <p>Enter an ASIN to begin.</p>}
      </div>
    </div>
  );
}
