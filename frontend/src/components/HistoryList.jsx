import React, { useEffect, useState } from 'react';
import { getRecent } from '../api';

export default function HistoryList({ onSelectAsin }) {
  const [rows, setRows] = useState([]);
  useEffect(() => { getRecent().then(setRows).catch(()=>{}); }, []);
  return (
    <div>
      <h4>Recent optimizations</h4>
      <ul>
        {rows.map(r => (
          <li key={r.id}>
            <button onClick={() => onSelectAsin(r.asin)} style={{ cursor: 'pointer' }}>
              {r.asin} — {new Date(r.created_at).toLocaleString()}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
