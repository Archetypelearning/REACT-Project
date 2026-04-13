import { useState } from 'react';

type Props = {
  onRun: (payload: { symbols: string[]; llm_mode: string; trading_mode: string; binance_enabled: boolean }) => Promise<void>;
};

export function RunControls({ onRun }: Props) {
  const [symbols, setSymbols] = useState('BTCUSDT,ETHUSDT');
  const [llmMode, setLlmMode] = useState('mock');
  const [tradingMode, setTradingMode] = useState('paper');
  const [binanceEnabled, setBinanceEnabled] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await onRun({
        symbols: symbols.split(',').map((s) => s.trim()).filter(Boolean),
        llm_mode: llmMode,
        trading_mode: tradingMode,
        binance_enabled: binanceEnabled,
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.card}>
      <h2>Run Pipeline</h2>
      <label style={styles.label}>Symbols</label>
      <input value={symbols} onChange={(e) => setSymbols(e.target.value)} style={styles.input} />

      <label style={styles.label}>LLM Mode</label>
      <select value={llmMode} onChange={(e) => setLlmMode(e.target.value)} style={styles.input}>
        <option value="mock">mock</option>
        <option value="ollama">ollama</option>
        <option value="openai">openai</option>
      </select>

      <label style={styles.label}>Trading Mode</label>
      <select value={tradingMode} onChange={(e) => setTradingMode(e.target.value)} style={styles.input}>
        <option value="paper">paper</option>
        <option value="live">live</option>
      </select>

      <label style={{ ...styles.label, display: 'flex', gap: 8, alignItems: 'center' }}>
        <input type="checkbox" checked={binanceEnabled} onChange={(e) => setBinanceEnabled(e.target.checked)} />
        Binance Enabled
      </label>

      <button type="submit" disabled={busy} style={styles.button}>
        {busy ? 'Running...' : 'Start Run'}
      </button>
    </form>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: { background: '#fff', padding: 20, borderRadius: 16, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' },
  label: { display: 'block', marginTop: 12, marginBottom: 6, fontWeight: 600 },
  input: { width: '100%', padding: 10, borderRadius: 10, border: '1px solid #d0d7de' },
  button: { marginTop: 16, padding: '10px 16px', borderRadius: 10, border: 0, cursor: 'pointer' },
};
