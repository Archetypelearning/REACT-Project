import { useState } from 'react';
import type { MemoryItem } from '../types';

export function MemoryPanel({
  memory,
  onSave,
}: {
  memory: MemoryItem[];
  onSave: (payload: { key: string; value: string }) => Promise<void>;
}) {
  const [key, setKey] = useState('preferred_symbols');
  const [value, setValue] = useState('BTCUSDT,ETHUSDT');

  return (
    <div style={styles.card}>
      <h2>Strategy Memory</h2>
      <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="memory key" style={styles.input} />
      <textarea value={value} onChange={(e) => setValue(e.target.value)} placeholder="memory value" style={styles.textarea} />
      <button onClick={() => onSave({ key, value })} style={styles.button}>Save Memory</button>

      <div style={{ marginTop: 18 }}>
        {memory.map((item) => (
          <div key={item.id} style={styles.memoryItem}>
            <strong>{item.key}</strong>
            <div>{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: { background: '#fff', padding: 20, borderRadius: 16, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' },
  input: { width: '100%', padding: 10, borderRadius: 10, border: '1px solid #d0d7de', marginBottom: 10 },
  textarea: { width: '100%', padding: 10, minHeight: 100, borderRadius: 10, border: '1px solid #d0d7de' },
  button: { marginTop: 12, padding: '10px 16px', borderRadius: 10, border: 0, cursor: 'pointer' },
  memoryItem: { borderTop: '1px solid #e5e7eb', paddingTop: 10, marginTop: 10 },
};
