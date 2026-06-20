/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MarketAsset {
  symbol: string;
  name: string;
  category: 'Gold/Silver' | 'Forex' | 'Indices' | 'Crypto';
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  history: number[]; // simple OHLC simulation
  smcDetections: {
    bos: boolean;
    choch: boolean;
    fvg: boolean;
    orderBlock: boolean;
    liquiditySweep: boolean;
    details: string[];
  };
}

export interface TradingPosition {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  size: number; // Lot size or crypto amount
  entryPrice: number;
  currentPrice: number;
  slPrice: number | null;
  tpPrice: number | null;
  pnl: number;
  timestamp: string;
  agentId?: string; // which agent suggested it
  strategyMatched?: string;
  initialSlPrice?: number | null;
  initialTpPrice?: number | null;
  trailingStopActive?: boolean;
  trailingStopDistance?: number;
  breakevenTriggered?: boolean;
  partialBooked?: boolean;
  profitLocked?: boolean;
  highestPrice?: number;
  lowestPrice?: number;
}

export interface TradingJournalEntry {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  size: number;
  entryPrice: number;
  exitPrice: number;
  pnl: number;
  durationMin: number;
  strategy: string;
  date: string;
  notes: string;
}

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  status: 'IDLE' | 'ANALYZING' | 'EXECUTING' | 'MONITORING' | 'RECOVERING' | 'HEALTHY';
  avatar: string;
  description: string;
  lastAction: string;
  reliability: number; // percentage
}

export interface TradingStrategy {
  id: string;
  name: string;
  description: string;
  type: 'Trend Following' | 'Scalping' | 'Swing Trading' | 'Mean Reversion' | 'Breakout Trading' | 'Grid Trading' | 'Arbitrage' | 'Liquidity Trading';
  riskSetting: 'LOW' | 'MEDIUM' | 'HIGH';
  isActive: boolean;
  winRateSimulated: number;
  sharpeRatio: number;
}

export interface EconomicEvent {
  id: string;
  time: string;
  currency: string;
  event: string;
  impact: 'LOW' | 'MEDIUM' | 'HIGH';
  previous: string;
  forecast: string;
  actual: string | null;
}

export interface PortfolioStats {
  balance: number;
  equity: number;
  usedMargin: number;
  freeMargin: number;
  marginLevel: number; // percentage
  pnl: number;
  dailyDrawdownPercent: number;
  maxDrawdownPercent: number;
}

export interface BacktestConfig {
  symbol: string;
  strategyId: string;
  startDate: string;
  endDate: string;
  initialCapital: number;
  riskTolerancePercent: number;
  useSMCFilters: boolean;
}

export interface BacktestResult {
  totalTrades: number;
  winRate: number;
  profitFactor: number;
  maxDrawdownPercent: number;
  netProfit: number;
  sharpeRatio: number;
  equityCurve: { date: string; equity: number }[];
}

export interface CyberSecurityLog {
  id: string;
  timestamp: string;
  event: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  component: string;
  status: 'PROTECTED' | 'Mitigated' | 'Logged';
}
