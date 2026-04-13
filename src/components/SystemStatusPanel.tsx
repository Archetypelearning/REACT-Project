import type { SystemStatus } from '../types';

export function SystemStatusPanel({ status }: { status: SystemStatus | null }) {
  return (
    <div style={styles.card}>
      <h2>System Status</h2>
      {!status ? (
        <p>Loading status...</p>
      ) : (
        <>
          <div style={styles.meta}><strong>Exchange:</strong> {status.exchange_provider}</div>
          <div style={styles.meta}><strong>Exchange enabled:</strong> {String(status.exchange_enabled)}</div>
          <div style={styles.meta}><strong>Live trading enabled:</strong> {String(status.live_trading_enabled)}</div>
          <div style={styles.meta}><strong>Default LLM:</strong> {status.llm_mode_default}</div>
          <div style={styles.meta}><strong>Default trading mode:</strong> {status.trading_mode_default}</div>
          <h4>Guardrails</h4>
          <ul>
            {status.safeguards.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: { background: '#fff', padding: 20, borderRadius: 16, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' },
  meta: { color: '#4b5563', marginTop: 6 },
};
