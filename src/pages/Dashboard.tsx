import { useEffect, useState } from 'react';
import { createRun, fetchMemory, fetchRuns, fetchSystemStatus, saveMemory } from '../api/client';
import { MemoryPanel } from '../components/MemoryPanel';
import { RunControls } from '../components/RunControls';
import { RunsPanel } from '../components/RunsPanel';
import { SystemStatusPanel } from '../components/SystemStatusPanel';
import type { MemoryItem, RunSummary, SystemStatus } from '../types';

export function Dashboard() {
  const [runs, setRuns] = useState<RunSummary[]>([]);
  const [memory, setMemory] = useState<MemoryItem[]>([]);
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const [runsData, memoryData, statusData] = await Promise.all([fetchRuns(), fetchMemory(), fetchSystemStatus()]);
      setRuns(runsData);
      setMemory(memoryData);
      setStatus(statusData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleRun(payload: { symbols: string[]; llm_mode: string; trading_mode: string; binance_enabled: boolean }) {
    await createRun(payload);
    await load();
  }

  async function handleSaveMemory(payload: { key: string; value: string }) {
    await saveMemory(payload);
    await load();
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={{ marginBottom: 4 }}>Crypto Trader Control Center</h1>
          <div style={{ color: '#4b5563' }}>React UI + FastAPI + SQLite trading research console</div>
        </div>
        <button onClick={load} style={styles.refresh}>Refresh</button>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.gridTop}>
        <RunControls onRun={handleRun} />
        <SystemStatusPanel status={status} />
      </div>

      <div style={styles.gridBottom}>
        <MemoryPanel memory={memory} onSave={handleSaveMemory} />
      </div>

      <div style={{ marginTop: 20 }}>
        <RunsPanel runs={runs} />
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', padding: 24, background: '#f3f4f6', fontFamily: 'Arial, sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  gridTop: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 },
  gridBottom: { display: 'grid', gridTemplateColumns: '1fr', gap: 20, marginTop: 20 },
  refresh: { padding: '10px 16px', borderRadius: 10, border: 0, cursor: 'pointer' },
  error: { marginBottom: 16, padding: 12, background: '#fee2e2', borderRadius: 12 },
};
