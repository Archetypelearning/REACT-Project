export type AgentLog = {
  id: number;
  agent_name: string;
  status: string;
  message: string;
  created_at: string;
};

export type TradePlan = {
  id: number;
  symbol: string;
  market_type: string;
  side: string;
  entry: number;
  stop: number;
  take_profit: number;
  likely_low?: number | null;
  likely_high?: number | null;
  confidence: number;
  size: number;
  notional_value: number;
  risk_amount: number;
  rationale: string;
  execution_status: string;
  created_at: string;
};

export type OrderRecord = {
  id: number;
  symbol: string;
  side: string;
  order_type: string;
  quantity: number;
  price?: number | null;
  status: string;
  provider_order_id?: string | null;
  provider_payload?: string | null;
  created_at: string;
};

export type RunSummary = {
  id: number;
  status: string;
  mode: string;
  trading_mode: string;
  exchange_provider: string;
  symbols_csv: string;
  summary?: string | null;
  error_message?: string | null;
  created_at: string;
  updated_at: string;
  agent_logs: AgentLog[];
  trade_plans: TradePlan[];
  orders: OrderRecord[];
};

export type MemoryItem = {
  id: number;
  key: string;
  value: string;
  is_active: boolean;
  updated_at: string;
};

export type SystemStatus = {
  app_name: string;
  exchange_enabled: boolean;
  live_trading_enabled: boolean;
  llm_mode_default: string;
  trading_mode_default: string;
  exchange_provider: string;
  safeguards: string[];
};
