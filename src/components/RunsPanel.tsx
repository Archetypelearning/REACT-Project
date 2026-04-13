import type { RunSummary } from '../types';

export function RunsPanel({ runs }: { runs: RunSummary[] }) {
  return (
    <div style={styles.card}>
      <h2>Recent Runs</h2>
      {runs.length === 0 ? <p>No runs yet.</p> : runs.map((run) => (
        <div key={run.id} style={styles.runBlock}>
          <div style={styles.row}><strong>Run #{run.id}</strong><span>{run.status}</span></div>
          <div style={styles.meta}>{run.summary}</div>
          <div style={styles.meta}>LLM: {run.mode} | Trading: {run.trading_mode} | Exchange: {run.exchange_provider}</div>
          <div style={styles.meta}>Symbols: {run.symbols_csv} | Created: {new Date(run.created_at).toLocaleString()}</div>
          {run.error_message && <div style={styles.error}>Error: {run.error_message}</div>}

          <h4>Agents</h4>
          <ul>
            {run.agent_logs.map((log) => (
              <li key={log.id}><strong>{log.agent_name}</strong>: {log.message}</li>
            ))}
          </ul>

          <h4>Trade Plans</h4>
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Symbol</th><th>Side</th><th>Entry</th><th>Stop</th><th>TP</th><th>Size</th><th>Notional</th><th>Risk</th><th>Status</th><th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                {run.trade_plans.map((trade) => (
                  <tr key={trade.id}>
                    <td>{trade.symbol}</td>
                    <td>{trade.side}</td>
                    <td>{trade.entry}</td>
                    <td>{trade.stop}</td>
                    <td>{trade.take_profit}</td>
                    <td>{trade.size}</td>
                    <td>{trade.notional_value}</td>
                    <td>{trade.risk_amount}</td>
                    <td>{trade.execution_status}</td>
                    <td>{trade.confidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4>Orders</h4>
          {run.orders.length === 0 ? <div style={styles.meta}>No orders recorded.</div> : (
            <ul>
              {run.orders.map((order) => (
                <li key={order.id}>
                  <strong>{order.symbol}</strong> {order.side} {order.quantity} @ {order.price ?? 'market'} → {order.status}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: { background: '#fff', padding: 20, borderRadius: 16, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' },
  runBlock: { borderTop: '1px solid #e5e7eb', paddingTop: 16, marginTop: 16 },
  row: { display: 'flex', justifyContent: 'space-between', gap: 12 },
  meta: { color: '#4b5563', marginTop: 4 },
  error: { marginTop: 8, color: '#991b1b' },
  table: { width: '100%', borderCollapse: 'collapse' },
};
