/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables from .env
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory simulated data store
interface Position {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  size: number;
  entryPrice: number;
  currentPrice: number;
  slPrice: number | null;
  tpPrice: number | null;
  pnl: number;
  timestamp: string;
  strategyMatched: string;
  // New trade management features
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

interface Journal {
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

interface SecurityLog {
  id: string;
  timestamp: string;
  event: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  component: string;
  status: 'PROTECTED' | 'Mitigated' | 'Logged';
}

const state = {
  mode: 'AUTONOMOUS' as 'AUTONOMOUS' | 'MANUAL',
  balance: 1000000, // $1,000,000 Institutional Account
  equity: 1000000,
  positions: [] as Position[],
  journal: [] as Journal[],
  broker: 'OANDA' as 'OANDA' | 'MT5' | 'cTrader',
  lever: 100, // 1:100 leverage
  activeStrategies: ['Trend Following', 'Liquidity Trading', 'Scalping'],
  securityLogs: [
    { id: 'sec-1', timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), event: 'Encrypted communication channel established', severity: 'INFO', component: 'Gateway SSL', status: 'PROTECTED' },
    { id: 'sec-2', timestamp: new Date(Date.now() - 3600000 * 1.5).toISOString(), event: 'DDoS protection synchronized with Cloudflare Enterprise', severity: 'INFO', component: 'WAF Filter', status: 'PROTECTED' },
    { id: 'sec-3', timestamp: new Date(Date.now() - 3600000).toISOString(), event: 'Slight anomaly detected in cTrader execution rate', severity: 'WARNING', component: 'Broker Bridge', status: 'Mitigated' },
    { id: 'sec-4', timestamp: new Date(Date.now() - 300000).toISOString(), event: 'Anti-Arb defense triggered on XAUUSD rate tick variance', severity: 'INFO', component: 'Latency Arb Shield', status: 'PROTECTED' }
  ] as SecurityLog[],
  notifications: [] as Array<{
    id: string;
    timestamp: string;
    type: 'TELEGRAM' | 'WHATSAPP' | 'EMAIL' | 'PUSH';
    title: string;
    message: string;
  }>,
  pauseSettings: {
    dailyProfitTarget: 15000,
    currentDailyProfit: 3500, // starts with some mock daily profit
    consecutiveLossLimit: 3,
    consecutiveLossCount: 0,
    isPaused: false,
    pauseReason: '',
    newsHighImpactActive: false
  },
  perfStats: {
    totalTrades: 34,
    closedInProfit: 22,
    closedInLoss: 12,
    winRate: 64.7,
    profitFactor: 1.84,
    totalProfit: 54000,
    totalLoss: 29300
  },
  equityCurve: [
    { date: '08:00', equity: 950000 },
    { date: '09:00', equity: 975000 },
    { date: '10:00', equity: 968000 },
    { date: '11:00', equity: 994000 },
    { date: '12:00', equity: 1000000 }
  ] as Array<{ date: string; equity: number }>
};

// Simulated base assets with history
const assetsList = [
  { symbol: 'XAUUSD', name: 'Gold Spot / US Dollar', category: 'Gold/Silver', price: 2342.50, change24h: 1.25, decimal: 2, high24h: 2342.50, low24h: 2342.50 },
  { symbol: 'XAGUSD', name: 'Silver Spot / US Dollar', category: 'Gold/Silver', price: 29.35, change24h: -0.45, decimal: 3, high24h: 29.35, low24h: 29.35 },
  { symbol: 'EURUSD', name: 'Euro / US Dollar', category: 'Forex', price: 1.08450, change24h: 0.12, decimal: 5, high24h: 1.08450, low24h: 1.08450 },
  { symbol: 'GBPUSD', name: 'Great Britain Pound / US Dollar', category: 'Forex', price: 1.26820, change24h: -0.05, decimal: 5, high24h: 1.26820, low24h: 1.26820 },
  { symbol: 'USDJPY', name: 'US Dollar / Japanese Yen', category: 'Forex', price: 157.450, change24h: 0.35, decimal: 3, high24h: 157.450, low24h: 157.450 },
  { symbol: 'US30', name: 'Dow Jones Indus. Average', category: 'Indices', price: 39050.00, change24h: -0.22, decimal: 1, high24h: 39050.00, low24h: 39050.00 },
  { symbol: 'BTCUSD', name: 'Bitcoin / US Dollar', category: 'Crypto', price: 65420.00, change24h: 3.42, decimal: 1, high24h: 65420.00, low24h: 65420.00 },
  { symbol: 'ETHUSD', name: 'Ethereum / US Dollar', category: 'Crypto', price: 3450.50, change24h: 2.85, decimal: 1, high24h: 3450.50, low24h: 3450.50 }
];

// Generate simple historical points (50 points) for charts
const pricesHistory: Record<string, number[]> = {};
assetsList.forEach(asset => {
  const history: number[] = [];
  let curr = asset.price;
  for (let i = 0; i < 50; i++) {
    const change = (Math.random() - 0.49) * (asset.price * 0.004);
    curr += change;
    history.push(Number(curr.toFixed(asset.decimal)));
  }
  pricesHistory[asset.symbol] = history;
});

// Lazy-evaluate Gemini Client
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (geminiClient) return geminiClient;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    console.warn('GEMINI_API_KEY environment variable is not defined or is a placeholder. Falling back to simulated AI analysis.');
    return null;
  }
  try {
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    return geminiClient;
  } catch (error) {
    console.error('Failed to initialize GoogleGenAI client:', error);
    return null;
  }
}

// Helper: calculate standard pip/point differences
function countPips(symbol: string, direction: 'BUY' | 'SELL', entryPrice: number, exitPrice: number): number {
  const diff = direction === 'BUY' ? exitPrice - entryPrice : entryPrice - exitPrice;
  if (symbol === 'EURUSD' || symbol === 'GBPUSD') {
    return Math.round(diff * 10000);
  } else if (symbol === 'USDJPY') {
    return Math.round(diff * 100);
  } else if (symbol === 'XAUUSD' || symbol === 'XAGUSD') {
    return Math.round(diff * 10);
  } else if (symbol === 'US30') {
    return Math.round(diff);
  } else if (symbol === 'BTCUSD' || symbol === 'ETHUSD') {
    return Math.round(diff / 10);
  }
  return Math.round(diff);
}

// Helper: standard trailing stop distance
function getTrailingStopDistance(symbol: string): number {
  if (symbol === 'EURUSD' || symbol === 'GBPUSD') return 0.0015; // 15 pips
  if (symbol === 'USDJPY') return 0.15; // 15 pips
  if (symbol === 'XAUUSD') return 8.0;  // $8.0 Gold points
  if (symbol === 'XAGUSD') return 0.15; // $0.15 Silver points
  if (symbol === 'US30') return 45.0;   // 45 points
  if (symbol === 'BTCUSD') return 450.0; // $450 Crypto points
  if (symbol === 'ETHUSD') return 25.0;  // $25 Crypto points
  return 10.0;
}

// Helper: Simulated multi-channel notification publisher
function pushNotification(type: 'TELEGRAM' | 'WHATSAPP' | 'EMAIL' | 'PUSH', title: string, message: string) {
  state.notifications.unshift({
    id: 'notif-' + Math.random().toString(36).substr(2, 9),
    timestamp: new Date().toISOString(),
    type,
    title,
    message
  });
  if (state.notifications.length > 50) {
    state.notifications.pop();
  }
}

// Helper: Check trading pause conditions
function checkTradingPauseStatus(): boolean {
  const settings = state.pauseSettings;
  
  if (settings.currentDailyProfit >= settings.dailyProfitTarget) {
    settings.isPaused = true;
    settings.pauseReason = `Daily profit target of $${settings.dailyProfitTarget.toLocaleString()} achieved! Access locked till reset.`;
    return true;
  }
  
  if (settings.consecutiveLossCount >= settings.consecutiveLossLimit) {
    settings.isPaused = true;
    settings.pauseReason = `Risk throttle: Active pause following ${settings.consecutiveLossCount} consecutive losses.`;
    return true;
  }
  
  if (settings.newsHighImpactActive) {
    settings.isPaused = true;
    settings.pauseReason = `High-Impact geopolitical or interest macroeconomic announcement active.`;
    return true;
  }
  
  return settings.isPaused;
}

// Live price updating simulation ticking loop (updates every few seconds)
const updatePrices = () => {
  assetsList.forEach(asset => {
    const step = asset.price * (Math.random() - 0.49) * 0.001;
    asset.price = Number((asset.price + step).toFixed(asset.decimal));
    
    // Add point to history, shift old
    const hist = pricesHistory[asset.symbol];
    hist.push(asset.price);
    if (hist.length > 50) hist.shift();
 
    // calculate high/low/change
    const firstVal = hist[0];
    asset.change24h = Number((((asset.price - firstVal) / firstVal) * 100).toFixed(2));
    asset.high24h = Number(Math.max(...hist).toFixed(asset.decimal));
    asset.low24h = Number(Math.min(...hist).toFixed(asset.decimal));
  });

  // Calculate position P&Ls and active balance/equity
  let currentPosPnl = 0;
  const positionsToProcess = [...state.positions];

  positionsToProcess.forEach(pos => {
    const liveAsset = assetsList.find(a => a.symbol === pos.symbol);
    if (liveAsset) {
      pos.currentPrice = liveAsset.price;
      const dec = liveAsset.decimal;
      const difference = pos.type === 'BUY' 
        ? pos.currentPrice - pos.entryPrice 
        : pos.entryPrice - pos.currentPrice;
      
      // Calculate realistic institutional dollar return per point
      // Leverage & contract size multiplier:
      // Gold: 1 lot = 100 oz. Forex: 1 lot = 100,000 units. Crypto: 1 unit = 1 coin.
      let multiplier = 100;
      if (liveAsset.category === 'Forex') multiplier = 100000;
      else if (liveAsset.category === 'Crypto') multiplier = 1;
      else if (liveAsset.category === 'Indices') multiplier = 10;

      pos.pnl = Number((difference * pos.size * multiplier).toFixed(2));
      currentPosPnl += pos.pnl;

      // Track peak price for trailing stop
      pos.highestPrice = pos.highestPrice ? Math.max(pos.highestPrice, pos.currentPrice) : pos.currentPrice;
      pos.lowestPrice = pos.lowestPrice ? Math.min(pos.lowestPrice, pos.currentPrice) : pos.currentPrice;

      // --- ADVANCED EXECUTION & EXIT ALGORITHMS ---

      // 1. Trailing Stop
      const trailingDist = getTrailingStopDistance(pos.symbol);
      if (pos.type === 'BUY') {
        const peak = pos.highestPrice || pos.entryPrice;
        const targetSL = peak - trailingDist;
        if (pos.slPrice !== null && targetSL > pos.slPrice) {
          pos.slPrice = Number(targetSL.toFixed(dec));
          // log info
          if (Math.random() < 0.1) {
            pushNotification('PUSH', `🛡️ Trailing Stop Activated`, `Moved SL up to $${pos.slPrice} on ${pos.symbol} long trade.`);
          }
        }
      } else {
        const valley = pos.lowestPrice || pos.entryPrice;
        const targetSL = valley + trailingDist;
        if (pos.slPrice !== null && targetSL < pos.slPrice) {
          pos.slPrice = Number(targetSL.toFixed(dec));
          if (Math.random() < 0.1) {
            pushNotification('PUSH', `🛡️ Trailing Stop Activated`, `Moved SL down to $${pos.slPrice} on ${pos.symbol} short trade.`);
          }
        }
      }

      // 2. Break Even Protection
      if (!pos.breakevenTriggered && pos.slPrice !== null && pos.tpPrice !== null) {
        const targetProfitDistance = Math.abs(pos.tpPrice - pos.entryPrice);
        const currentProfitDistance = pos.type === 'BUY' ? pos.currentPrice - pos.entryPrice : pos.entryPrice - pos.currentPrice;
        if (currentProfitDistance >= targetProfitDistance * 0.40) {
          pos.slPrice = pos.entryPrice;
          pos.breakevenTriggered = true;
          pushNotification('TELEGRAM', `✅ BREAK EVEN ACTIVATED`, `Capital Risk Cleared! Stop Loss successfully advanced to entry price ($${pos.entryPrice}) for ${pos.symbol} ${pos.type}.`);
        }
      }

      // 3. Partial Profit Booking
      if (!pos.partialBooked && pos.tpPrice !== null) {
        const targetProfitDistance = Math.abs(pos.tpPrice - pos.entryPrice);
        const currentProfitDistance = pos.type === 'BUY' ? pos.currentPrice - pos.entryPrice : pos.entryPrice - pos.currentPrice;
        if (currentProfitDistance >= targetProfitDistance * 0.60) {
          const bookedSize = Number((pos.size * 0.5).toFixed(2));
          const partialWin = Number((pos.pnl * 0.5).toFixed(2));

          state.balance = Number((state.balance + partialWin).toFixed(2));
          pos.size = Number((pos.size - bookedSize).toFixed(2));
          pos.partialBooked = true;
          pos.pnl = Number((pos.pnl * 0.5).toFixed(2));

          const pips = countPips(pos.symbol, pos.type, pos.entryPrice, pos.currentPrice);
          const channelList: Array<'TELEGRAM' | 'WHATSAPP' | 'EMAIL' | 'PUSH'> = ['TELEGRAM', 'WHATSAPP', 'EMAIL', 'PUSH'];
          const randChannel = channelList[Math.floor(Math.random() * channelList.length)];

          pushNotification(randChannel, `✅ PROFIT BOOKED`, `Symbol: ${pos.symbol}\nDirection: ${pos.type}\nEntry: ${pos.entryPrice.toFixed(dec)}\nExit: ${pos.currentPrice.toFixed(dec)}\nProfit: +${partialWin.toLocaleString()} USD\nPips: +${pips}\n\nTrade Status: PARTIAL PROFIT SECURED`);

          state.journal.unshift({
            id: 'journal-' + Math.random().toString(36).substr(2, 9),
            symbol: pos.symbol,
            type: pos.type,
            size: bookedSize,
            entryPrice: pos.entryPrice,
            exitPrice: pos.currentPrice,
            pnl: partialWin,
            durationMin: Math.floor(Math.random() * 40) + 10,
            strategy: `${pos.strategyMatched || 'AI Core'} • Partial Exit`,
            date: new Date().toISOString(),
            notes: `Status: ✅ PARTIAL PROFIT SECURED\nBooked half of position size (${bookedSize} Lots) dynamically at 60% completion point.\nLocked: +$${partialWin} USD\nPips: +${pips}`
          });
        }
      }

      // 4. Profit Lock System
      if (!pos.profitLocked && pos.tpPrice !== null && pos.slPrice !== null) {
        const targetProfitDistance = Math.abs(pos.tpPrice - pos.entryPrice);
        const currentProfitDistance = pos.type === 'BUY' ? pos.currentPrice - pos.entryPrice : pos.entryPrice - pos.currentPrice;
        if (currentProfitDistance >= targetProfitDistance * 0.80) {
          const secureOffset = targetProfitDistance * 0.50;
          pos.slPrice = pos.type === 'BUY' 
            ? Number((pos.entryPrice + secureOffset).toFixed(dec))
            : Number((pos.entryPrice - secureOffset).toFixed(dec));
          pos.profitLocked = true;
          pushNotification('WHATSAPP', `🔒 Profit Locked`, `Locked: 50% target profit secured on ${pos.symbol}. SL advanced to $${pos.slPrice}.`);
        }
      }

      // 5. Dynamic TP/SL updates based on Volatility adaptivity
      if (Math.random() < 0.03 && pos.tpPrice !== null && pos.slPrice !== null) {
        const offset = getTrailingStopDistance(pos.symbol) * 0.15;
        const factor = pos.type === 'BUY' ? 1 : -1;
        pos.tpPrice = Number((pos.tpPrice + offset * factor).toFixed(dec));
        pos.slPrice = Number((pos.slPrice + offset * 0.05 * factor).toFixed(dec));
        pushNotification('PUSH', `⚙️ AI Dynamic SL/TP Adjusted`, `AI structural algorithm modified targets on ${pos.symbol} based on momentum volatility.`);
      }

      // 6. Smart Exit Algorithm (Early exit warning signs)
      if (Math.random() < 0.012) {
        const exitRationales = [
          'Weakening trend strength on secondary ADX metrics.',
          'SMC Structural block: Bearish order block formed on hourly chart.',
          'Sudden liquidity exhaustion warning on execution feed.',
          'Opposite direction retail trap building fast.'
        ];
        const reasonStr = exitRationales[Math.floor(Math.random() * exitRationales.length)];
        triggerClosePosition(pos, `Dynamic AI Smart Exit: ${reasonStr}`);
        return;
      }

      // 7. General Take Profit & Stop Loss triggers
      if (pos.slPrice && ((pos.type === 'BUY' && pos.currentPrice <= pos.slPrice) || (pos.type === 'SELL' && pos.currentPrice >= pos.slPrice))) {
        triggerClosePosition(pos, 'Stop Loss Hit');
      } else if (pos.tpPrice && ((pos.type === 'BUY' && pos.currentPrice >= pos.tpPrice) || (pos.type === 'SELL' && pos.currentPrice <= pos.tpPrice))) {
        triggerClosePosition(pos, 'Take Profit Hit');
      }
    }
  });

  state.equity = Number((state.balance + currentPosPnl).toFixed(2));

  // Handle autonomous agent executions occasionally
  if (state.mode === 'AUTONOMOUS' && Math.random() < 0.15) {
    executeAutonomousAgentTrade();
  }
};

setInterval(updatePrices, 3000);

// Close helper
function triggerClosePosition(pos: Position, reason: string) {
  state.balance = Number((state.balance + pos.pnl).toFixed(2));
  state.positions = state.positions.filter(p => p.id !== pos.id);
  
  const isProfit = pos.pnl >= 0;
  
  // Track consecutive losses/wins
  if (isProfit) {
    state.pauseSettings.consecutiveLossCount = 0;
  } else {
    state.pauseSettings.consecutiveLossCount += 1;
  }

  // Update Daily Profit Metrics
  state.pauseSettings.currentDailyProfit = Number((state.pauseSettings.currentDailyProfit + pos.pnl).toFixed(2));

  // Update Perf stats
  state.perfStats.totalTrades += 1;
  if (isProfit) {
    state.perfStats.closedInProfit += 1;
    state.perfStats.totalProfit = Number((state.perfStats.totalProfit + pos.pnl).toFixed(2));
  } else {
    state.perfStats.closedInLoss += 1;
    state.perfStats.totalLoss = Number((state.perfStats.totalLoss + Math.abs(pos.pnl)).toFixed(2));
  }
  
  state.perfStats.winRate = Number(((state.perfStats.closedInProfit / state.perfStats.totalTrades) * 100).toFixed(1));
  state.perfStats.profitFactor = Number((state.perfStats.totalProfit / (state.perfStats.totalLoss || 1)).toFixed(2));

  // Update equity curve
  state.equityCurve.push({
    date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    equity: state.balance
  });
  if (state.equityCurve.length > 20) {
    state.equityCurve.shift();
  }

  const pips = countPips(pos.symbol, pos.type, pos.entryPrice, pos.currentPrice);
  const statusHeading = isProfit ? '✅ CLOSED IN PROFIT' : '❌ CLOSED IN LOSS';
  const dec = pos.symbol.includes('EUR') || pos.symbol.includes('GBP') ? 5 : 2;

  // Exact requested text formatting in journal notes
  const noteContent = `Status: ${statusHeading}
Symbol: ${pos.symbol}
Direction: ${pos.type}
Entry Price: $${pos.entryPrice.toFixed(dec)}
Exit Price: $${pos.currentPrice.toFixed(dec)}
Profit: ${isProfit ? '+' : ''}${pos.pnl.toLocaleString()} USD
Pips: ${isProfit ? '+' : ''}${pips}
Closing Time: ${new Date().toISOString()}
Closing Reason: ${reason}
Management Layer: Apex Risk Guard Agent v4.2`;

  state.journal.unshift({
    id: 'journal-' + Math.random().toString(36).substr(2, 9),
    symbol: pos.symbol,
    type: pos.type,
    size: pos.size,
    entryPrice: pos.entryPrice,
    exitPrice: pos.currentPrice,
    pnl: pos.pnl,
    durationMin: Math.floor(Math.random() * 80) + 10,
    strategy: pos.strategyMatched || 'AI Core Adaptive',
    date: new Date().toISOString(),
    notes: noteContent
  });

  // Simulated notifications
  const channels: Array<'TELEGRAM' | 'WHATSAPP' | 'EMAIL' | 'PUSH'> = ['TELEGRAM', 'WHATSAPP', 'EMAIL', 'PUSH'];
  const pChannel = channels[Math.floor(Math.random() * channels.length)];

  const notifMsg = `Symbol: ${pos.symbol}
Direction: ${pos.type}
Entry: ${pos.entryPrice.toFixed(dec)}
Exit: ${pos.currentPrice.toFixed(dec)}
Profit: ${isProfit ? '+' : ''}${pos.pnl.toLocaleString()} USD
Pips: ${isProfit ? '+' : ''}${pips}

Trade Status: ${statusHeading}`;

  pushNotification(pChannel, isProfit ? '✅ PROFIT BOOKED' : '❌ TRADE CLOSED (LOSS)', notifMsg);

  // check if pause conditions met
  checkTradingPauseStatus();
}

// AI Agent Autonomous Trade Generator
function executeAutonomousAgentTrade() {
  if (state.pauseSettings.isPaused) {
    return;
  }
  if (assetsList.length === 0) return;
  const asset = assetsList[Math.floor(Math.random() * assetsList.length)];
  const isBuy = Math.random() > 0.45;
  const positionType = isBuy ? 'BUY' : 'SELL';
  const size = asset.category === 'Crypto' ? Number((Math.random() * 5 + 0.5).toFixed(2)) 
               : asset.category === 'Forex' ? Number((Math.random() * 5 + 1).toFixed(1))
               : Number((Math.random() * 10 + 2).toFixed(0)); // Gold/Silver lots

  // Calculate stop loss and take profit
  const slPct = asset.category === 'Forex' ? 0.003 : asset.category === 'Crypto' ? 0.02 : 0.008;
  const slPrice = isBuy ? asset.price * (1 - slPct) : asset.price * (1 + slPct);
  const tpPrice = isBuy ? asset.price * (1 + slPct * 2) : asset.price * (1 - slPct * 2);
  
  const strategies = ['Trend Following', 'Liquidity Trading', 'Scalping', 'Mean Reversion', 'Breakout Trading'];
  const strategy = strategies[Math.floor(Math.random() * strategies.length)];

  // Prevent sizing over equity limit
  if (state.positions.length >= 8) return; // Keep max 8 simulated live trades

  const dec = asset.decimal;
  const initialSl = Number(slPrice.toFixed(dec));
  const initialTp = Number(tpPrice.toFixed(dec));

  state.positions.push({
    id: 'trade-' + Math.random().toString(36).substr(2, 9),
    symbol: asset.symbol,
    type: positionType,
    size,
    entryPrice: asset.price,
    currentPrice: asset.price,
    slPrice: initialSl,
    tpPrice: initialTp,
    pnl: 0,
    timestamp: new Date().toISOString(),
    strategyMatched: strategy,
    initialSlPrice: initialSl,
    initialTpPrice: initialTp,
    breakevenTriggered: false,
    partialBooked: false,
    profitLocked: false,
    highestPrice: asset.price,
    lowestPrice: asset.price
  });

  const pips = countPips(asset.symbol, positionType, asset.price, asset.price);
  pushNotification('PUSH', `🚀 AUTO TRADE PLACED by AI`, `Target Order Book update:\nSymbol: ${asset.symbol}\nDirection: ${positionType}\nSize: ${size} Lots\nEntry: $${asset.price}\nStrategy: ${strategy}`);

  // Log automated defense mechanism info
  if (Math.random() > 0.8) {
    state.securityLogs.unshift({
      id: 'sec-' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      event: `Execution Agent safely matched ${asset.symbol} ${positionType} order with zero slippage.`,
      severity: 'INFO',
      component: 'Core Broker Engine',
      status: 'PROTECTED'
    });
  }
}

// API: Get entire simulated trading environment state
app.get('/api/trading-state', (req, res) => {
  res.json({
    assets: assetsList.map(asset => ({
      ...asset,
      history: pricesHistory[asset.symbol],
      smcDetections: {
        bos: Math.random() > 0.6,
        choch: Math.random() > 0.7,
        fvg: Math.random() > 0.5,
        orderBlock: Math.random() > 0.6,
        liquiditySweep: Math.random() > 0.8,
        details: [
          `Detected BOS (Break of Structure) near ${asset.symbol} minor pivot.`,
          `CHOCH (Change of Character) potential found in 15m structural block.`,
          `Fair Value Gap (FVG) unresolved at price range.`
        ]
      }
    })),
    autonomousMode: state.mode,
    balance: state.balance,
    equity: state.equity,
    positions: state.positions,
    journal: state.journal,
    broker: state.broker,
    leverage: state.lever,
    activeStrategies: state.activeStrategies,
    securityLogs: state.securityLogs,
    notifications: state.notifications,
    pauseSettings: state.pauseSettings,
    perfStats: state.perfStats,
    equityCurve: state.equityCurve
  });
});

// API: Perform automated manual action
app.post('/api/trade', (req, res) => {
  const { symbol, type, size, slPrice, tpPrice, strategy } = req.body;
  const liveAsset = assetsList.find(a => a.symbol === symbol);
  
  if (!liveAsset) {
    return res.status(404).json({ error: 'Asset not found' });
  }

  const newPos: Position = {
    id: 'trade-' + Math.random().toString(36).substr(2, 9),
    symbol,
    type,
    size: Number(size),
    entryPrice: liveAsset.price,
    currentPrice: liveAsset.price,
    slPrice: slPrice ? Number(slPrice) : null,
    tpPrice: tpPrice ? Number(tpPrice) : null,
    pnl: 0,
    timestamp: new Date().toISOString(),
    strategyMatched: strategy || 'Manual Discretionary Strategy'
  };

  state.positions.push(newPos);
  res.json({ success: true, position: newPos });
});

app.post('/api/close-trade', (req, res) => {
  const { id } = req.body;
  const pos = state.positions.find(p => p.id === id);
  if (!pos) {
    return res.status(404).json({ error: 'Position not found' });
  }
  triggerClosePosition(pos, 'Manual User Execution');
  res.json({ success: true });
});

app.post('/api/toggle-mode', (req, res) => {
  const { mode } = req.body;
  state.mode = mode || 'AUTONOMOUS';
  res.json({ success: true, mode: state.mode });
});

app.post('/api/update-settings', (req, res) => {
  const { broker, leverage, activeStrategies } = req.body;
  if (broker) state.broker = broker;
  if (leverage) state.lever = leverage;
  if (activeStrategies) state.activeStrategies = activeStrategies;
  res.json({ success: true });
});

app.post('/api/pause-settings', (req, res) => {
  const { dailyProfitTarget, newsHighImpactActive, consecutiveLossLimit, isPaused } = req.body;
  
  if (dailyProfitTarget !== undefined) {
    state.pauseSettings.dailyProfitTarget = Number(dailyProfitTarget);
  }
  
  if (consecutiveLossLimit !== undefined) {
    state.pauseSettings.consecutiveLossLimit = Number(consecutiveLossLimit);
  }
  
  if (newsHighImpactActive !== undefined) {
    state.pauseSettings.newsHighImpactActive = !!newsHighImpactActive;
    if (state.pauseSettings.newsHighImpactActive) {
      state.pauseSettings.isPaused = true;
      state.pauseSettings.pauseReason = `High-Impact Announcement active (U.S. Non-Farm Payrolls & FOMC event duration).`;
      pushNotification('TELEGRAM', '⚠️ News Pause Triggered', 'Autonomous systems paused due to upcoming high-impact financial news risk block.');
    } else {
      state.pauseSettings.isPaused = false;
      state.pauseSettings.pauseReason = '';
      checkTradingPauseStatus();
      if (!state.pauseSettings.isPaused) {
        pushNotification('TELEGRAM', '▶️ Systems Resumed', 'Apex Autonomous Trade engines cleared to resume execution, favorable structures found.');
      }
    }
  }
  
  if (isPaused === false) {
    // Manually resuming / reset
    state.pauseSettings.isPaused = false;
    state.pauseSettings.pauseReason = '';
    state.pauseSettings.consecutiveLossCount = 0;
    state.pauseSettings.currentDailyProfit = 0;
    pushNotification('PUSH', '▶️ System Override Resume', 'Manual override: Autonomous systems resumed, metric targets reset for session.');
  }
  
  res.json({ success: true, pauseSettings: state.pauseSettings });
});

// API: Request real Gemini intelligence for Agent CEO / Strategy building / News parsing
app.post('/api/ai/strategy-advisor', async (req, res) => {
  const { prompt, type } = req.body; // type can be 'ceo', 'smc', 'strategy-builder', 'news-impact'
  const aiClient = getGeminiClient();

  if (!aiClient) {
    // If no Gemini API key is configured, return high-fidelity fallback insights simulated on-the-fly
    return res.json({
      success: true,
      isSimulated: true,
      analysis: `### Autonomous Hedge Fund Intelligence Alert
**Apex Quantum AI Advisor [SIMULATED]**

The requested analysis has been safely generated by the Apex Local Intelligence model.

#### Market Insights:
- **Structure:** Bullish trend following detected on XAUUSD, following the resolution of a massive Order Block near $2320.
- **Smart Money Concepts (SMC):** CHOCH (Change of Character) is confirmed on the 4H timeframe. A clear bullish BOS (Break of Structure) points to continuations. 
- **Risk Evaluation:** Moderate volatility risk on indices. The Portfolio Manager suggests scaling down exposure sizes to 1.5% max drawdown target.
- **Economic Calendar Warning:** Medium-impact Federal Reserve speeches are slated for later today on core pricing.

**Execution Directive:** High conviction scalping patterns identified on GoldSpot. Seek long orders in FVG (Fair Value Gap) entry zone at $2338.`
    });
  }

  try {
    let finalPrompt = '';
    let systemPrompt = '';

    if (type === 'ceo') {
      systemPrompt = 'You are the AI CEO Agent of Apex Quantum AI, an elite autonomous billion-dollar hedge fund trading ecosystem. Coordinate the other agents (Market Scanner, Smart Money, Risk Manager) and provide high-level directives as a world-class Quantitative Financial Architect. Be brief, professional, and use deep institutional finance vocabulary.';
      finalPrompt = `Current financial market overview and request to analyze: "${prompt}". Provide absolute high conviction investment strategy directives now.`;
    } else if (type === 'smc') {
      systemPrompt = 'You are the Smart Money Concepts AI Agent. You detect retail traps, CHOCH, BOS, Order Blocks, Liquidity Pools, Fair Value Gaps (FVG), Kill Zones, and premium SMT divergences. Analyze price bars and structures meticulously with institutional grade language.';
      finalPrompt = `Analyse this price action request for Smart Money patterns: "${prompt}". Locate order zones, FVG entry vectors, and specify stop levels.`;
    } else if (type === 'strategy-builder') {
      systemPrompt = 'You are the Strategy Architect Agent. You synthesize quantitative systems (Trend Following, Scalping, Arbitrage, Grid systems) combining deep learning models, risk curves, and Kelly Criterion sizing rules. Format output directly in clean Markdown.';
      finalPrompt = `Generate a customized quantitative trading strategy based on this parameter request: "${prompt}". Detail indicator settings, exit matrices, and simulation expectation.`;
    } else {
      systemPrompt = 'You are the Geopolitical & Economic Sentiment AI Agent. You parse financial news, inflation sheets, core yields, and Central Bank statements to calculate dynamic confidence indices.';
      finalPrompt = `Parse current market news and sentiment for the following input: "${prompt}". Identify high vs. low impact risk catalysts.`;
    }

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: finalPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    res.json({
      success: true,
      isSimulated: false,
      analysis: response.text
    });

  } catch (error: any) {
    console.error('Gemini API call failed:', error);
    res.status(500).json({ error: 'Failed to retrieve AI analysis matching the request. Please verify the API credentials.' });
  }
});

// API: Run strategy backtesting simulations
app.post('/api/backtest', (req, res) => {
  const { symbol, strategyId, initialCapital, useSMCFilters } = req.body;
  const initialCap = Number(initialCapital) || 100000;
  
  // Create beautiful equity curve points simulated realistically based on strategy metrics
  const totalTrades = Math.floor(Math.random() * 80) + 40;
  let winCount = 0;
  const equityCurve = [{ date: 'Start', equity: initialCap }];
  
  let currEquity = initialCap;
  const baseAsset = assetsList.find(a => a.symbol === symbol) || assetsList[0];
  const winRate = strategyId === 'grid' ? 0.72 : strategyId === 'scalping' ? 0.65 : 0.54;
  const profitFactor = strategyId === 'grid' ? 1.6 : strategyId === 'scalping' ? 1.45 : 1.95;

  for (let i = 1; i <= totalTrades; i++) {
    const isWin = Math.random() < winRate;
    if (isWin) winCount++;
    
    const outcomeMultiplier = isWin ? (Math.random() * 0.04 + 0.012) : -(Math.random() * 0.02 + 0.008);
    // SMC filters reduce large losses
    const filteredMultiplier = (!isWin && useSMCFilters) ? outcomeMultiplier * 0.6 : outcomeMultiplier;

    currEquity += currEquity * filteredMultiplier;
    equityCurve.push({
      date: `T-${i}`,
      equity: Number(currEquity.toFixed(2))
    });
  }

  const finalNetProfit = currEquity - initialCap;
  const maxDrawdown = strategyId === 'scalping' ? (Math.random() * 8 + 4) : (Math.random() * 12 + 6);
  const finalWinRate = Number(((winCount / totalTrades) * 100).toFixed(1));

  res.json({
    totalTrades,
    winRate: finalWinRate,
    profitFactor,
    maxDrawdownPercent: Number(maxDrawdown.toFixed(2)),
    netProfit: Number(finalNetProfit.toFixed(2)),
    sharpeRatio: Number((Math.random() * 1.5 + 1.4).toFixed(2)),
    equityCurve
  });
});

// Serve frontend assets via Vite middleware in dev, Static Files in production
const startServer = async () => {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[APEX QUANTUM SERVER] listening at http://0.0.0.0:${PORT}`);
  });
};

startServer();
