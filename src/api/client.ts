import type { MemoryItem, RunSummary, SystemStatus } from '../types';

const API_BASE = 'http://127.0.0.1:8000/api';

async function parseJson<T>(res: Response, fallback: string): Promise<T> {
  if (!res.ok) {
    let message = fallback;
    try {
      const payload = await res.json();
      message = payload.detail ?? payload.message ?? fallback;
    } catch {
      // ignore
    }
    throw new Error(message);
  }
  return res.json();
}

export async function fetchRuns(): Promise<RunSummary[]> {
  const res = await fetch(`${API_BASE}/runs`);
  return parseJson<RunSummary[]>(res, 'Failed to load runs');
}

export async function createRun(payload: {
  symbols: string[];
  llm_mode: string;
  trading_mode: string;
  binance_enabled: boolean;
}): Promise<RunSummary> {
  const res = await fetch(`${API_BASE}/runs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJson<RunSummary>(res, 'Failed to create run');
}

export async function fetchMemory(): Promise<MemoryItem[]> {
  const res = await fetch(`${API_BASE}/memory`);
  return parseJson<MemoryItem[]>(res, 'Failed to load memory');
}

export async function saveMemory(payload: { key: string; value: string }): Promise<MemoryItem> {
  const res = await fetch(`${API_BASE}/memory`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJson<MemoryItem>(res, 'Failed to save memory');
}

export async function fetchSystemStatus(): Promise<SystemStatus> {
  const res = await fetch(`${API_BASE}/system/status`);
  return parseJson<SystemStatus>(res, 'Failed to load system status');
}
