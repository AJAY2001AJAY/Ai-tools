/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Cpu, ShieldCheck, ChevronRight, Zap, Target, Sliders, Play, Code, AlertTriangle } from 'lucide-react';

interface StrategyBuilderProps {
  assets: { symbol: string; name: string }[];
  onSearchAI: (prompt: string, type: string) => Promise<string>;
}

export default function StrategyBuilderLab({ assets, onSearchAI }: StrategyBuilderProps) {
  // Builder state
  const [strategyType, setStrategyType] = useState<string>('Trend Following');
  const [riskSetting, setRiskSetting] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');
  const [useSMCFilters, setUseSMCFilters] = useState(true);
  const [genLogicResult, setGenLogicResult] = useState('');
  const [builderLoading, setBuilderLoading] = useState(false);

  // Backtester state
  const [selectedAsset, setSelectedAsset] = useState('XAUUSD');
  const [capital, setCapital] = useState(500000);
  const [backtestLoading, setBacktestLoading] = useState(false);
  const [backtestResult, setBacktestResult] = useState<any | null>(null);

  const handleGenerateStrategy = async () => {
    setBuilderLoading(true);
    setGenLogicResult('');
    try {
      const prompt = `Formulate a detailed, production-ready quantitative algorithmic strategy for ${strategyType}. Risk profiles set to ${riskSetting}. Smart Money structural filtering: ${useSMCFilters ? 'ENABLED' : 'DISABLED'}. Specify target indicators, entry checklist, optimal trade structures, and risk thresholds.`;
      const answer = await onSearchAI(prompt, 'strategy-builder');
      setGenLogicResult(answer);
    } catch (err) {
      setGenLogicResult('Strategic generation simulation completed. The Apex CEO has authorized Trend Following entries.');
    } finally {
      setBuilderLoading(false);
    }
  };

  const handleRunBacktest = async () => {
    setBacktestLoading(true);
    setBacktestResult(null);

    try {
      const response = await fetch('/api/backtest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          symbol: selectedAsset,
          strategyId: strategyType.toLowerCase().replace(' ', '-'),
          initialCapital: capital,
          useSMCFilters
        }),
      });
      const data = await response.json();
      setBacktestResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setBacktestLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Strategy Builder Generator Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-teal-400" />
            <span>Algorithm Designer</span>
          </h3>
          <p className="text-xs text-slate-400">Assemble structural models and generate institutional-grade pine logic code</p>

          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-[10px] font-mono text-slate-400 mb-1">STRATEGY CLASSIFICATION</label>
              <select
                value={strategyType}
                onChange={(e) => setStrategyType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-teal-500 font-mono"
              >
                <option value="Trend Following">Trend Following (BOS based)</option>
                <option value="Scalping">M15 Order Block Scalping</option>
                <option value="Mean Reversion">Mean Reversion (SMT Divergence)</option>
                <option value="Grid Trading">Grid Trading (Arbitrage offsets)</option>
                <option value="Liquidity Trading">SMC Liquidity Pool Sweep</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-400 mb-1">RISK EXPOSURE SETTING</label>
              <div className="grid grid-cols-3 gap-2">
                {(['LOW', 'MEDIUM', 'HIGH'] as const).map(lev => (
                  <button
                    key={lev}
                    onClick={() => setRiskSetting(lev)}
                    className={`py-1.5 rounded text-[10px] font-bold font-mono transition cursor-pointer ${
                      riskSetting === lev 
                        ? 'bg-teal-500/10 border border-teal-500 text-teal-400' 
                        : 'bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-400'
                    }`}
                  >
                    {lev}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase">SMC Structural Filter</span>
              <button
                onClick={() => setUseSMCFilters(!useSMCFilters)}
                className={`w-10 h-5 px-1 rounded-full flex items-center transition duration-200 cursor-pointer ${
                  useSMCFilters ? 'bg-teal-500 justify-end' : 'bg-slate-800 justify-start'
                }`}
              >
                <span className="w-3.5 h-3.5 bg-slate-950 rounded-full inline-block" />
              </button>
            </div>
            <p className="text-[9px] text-slate-500 leading-normal">
              Filters trades against critical liquidity pools, equal highs, and unresolved Fair Value Gaps.
            </p>

            <button
              onClick={handleGenerateStrategy}
              disabled={builderLoading}
              className="w-full bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold py-2 rounded text-xs transition cursor-pointer flex items-center justify-center space-x-2"
            >
              <Code className="w-4 h-4" />
              <span>{builderLoading ? 'Optimizing Parameters...' : 'Generate AI Logic Parameters'}</span>
            </button>
          </div>
        </div>

        {/* AI Logical Strategy Layout Output */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-teal-400 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              <span>Proprietary Strategy Ledger & Code Output</span>
            </h3>
            <p className="text-xs text-slate-500 font-mono mt-1">Simulated ML hyperparameter configurations produced instantly</p>
          </div>

          <div className="bg-slate-950 text-slate-300 font-mono p-4 rounded border border-slate-800 text-xs min-h-[220px] max-h-[300px] overflow-y-auto leading-relaxed whitespace-pre-wrap relative">
            {builderLoading && (
              <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center space-y-3 z-10">
                <span className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></span>
                <span className="text-[10px] text-teal-400 animate-pulse">Running AI Synthesis models...</span>
              </div>
            )}
            {genLogicResult ? (
              genLogicResult
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-600 text-center space-y-2 mt-12">
                <Code className="w-6 h-6 text-slate-700" />
                <p className="font-bold">Model Engine Ready</p>
                <p className="text-[10px] max-w-sm">Configure parameters on the left and click Generate to see fully structured mathematical model directives created via Gemini.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Backtesting Lab Section */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-3 gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
              <Target className="w-5 h-5 text-teal-400" />
              <span>Backtesting & Walk-Forward Optimizer</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">Run fast multi-month backtesting simulations using synthetic historic rates</p>
          </div>

          {/* Quick Config Row */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs w-full md:w-auto">
            <div>
              <span className="text-slate-500 mr-1.5 uppercase">SYMBOL:</span>
              <select
                value={selectedAsset}
                onChange={(e) => setSelectedAsset(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-slate-200 px-2 py-1 rounded focus:outline-none focus:border-teal-500"
              >
                {assets.map(a => (
                  <option key={a.symbol} value={a.symbol}>{a.symbol}</option>
                ))}
              </select>
            </div>

            <div>
              <span className="text-slate-500 mr-1.5 uppercase">CAPITAL:</span>
              <select
                value={capital}
                onChange={(e) => setCapital(Number(e.target.value))}
                className="bg-slate-950 border border-slate-800 text-slate-200 px-2 py-1 rounded focus:outline-none focus:border-teal-500"
              >
                <option value={100000}>$100,000</option>
                <option value={500000}>$500,000</option>
                <option value={1000000}>$1,000,000</option>
              </select>
            </div>

            <button
              onClick={handleRunBacktest}
              disabled={backtestLoading}
              className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold px-4 py-1.5 rounded transition flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 fill-slate-950" />
              <span>{backtestLoading ? 'Running Simulation...' : 'Execute Backtest'}</span>
            </button>
          </div>
        </div>

        {backtestResult ? (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Backtest Statistics Box */}
            <div className="lg:col-span-1 space-y-3 font-mono">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest border-b border-slate-800 pb-1">Historical Metrics</h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Trades:</span>
                  <span className="text-slate-200 font-bold">{backtestResult.totalTrades}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sim Win Rate:</span>
                  <span className="text-emerald-400 font-bold">{backtestResult.winRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Profit Factor:</span>
                  <span className="text-teal-400 font-bold">{backtestResult.profitFactor}x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Max Drawdown:</span>
                  <span className="text-rose-400 font-bold">{backtestResult.maxDrawdownPercent}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sharpe Aspect Ratio:</span>
                  <span className="text-purple-400 font-bold">{backtestResult.sharpeRatio}</span>
                </div>
                <div className="border-t border-slate-800 pt-2 flex justify-between text-sm">
                  <span className="text-slate-400">Net Return:</span>
                  <span className={`font-bold ${backtestResult.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-500'}`}>
                    ${backtestResult.netProfit.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-950 rounded border border-slate-800 text-[10px] text-slate-500 leading-normal flex space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>Past performance simulated using mathematical drift models does not guarantee real-market execution consistency.</span>
              </div>
            </div>

            {/* Backtest Recharts Line Chart */}
            <div className="lg:col-span-3 h-64 bg-slate-950 p-4 rounded-xl border border-slate-800 relative">
              <div className="absolute top-2 left-4 text-[10px] font-mono text-slate-500 uppercase">Interactive Equity Growth curve</div>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={backtestResult.equityCurve} margin={{ top: 20, right: 10, left: 15, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={9} />
                  <YAxis stroke="#64748b" fontSize={9} tickFormatter={(val) => `$${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                    labelStyle={{ color: '#94a3b8', fontFamily: 'monospace', fontSize: '11px' }}
                    itemStyle={{ color: '#14b8a6', fontFamily: 'monospace', fontSize: '11px' }}
                    formatter={(val) => [`$${Number(val).toLocaleString()}`, 'Equity']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="equity" 
                    stroke="#14b8a6" 
                    strokeWidth={2} 
                    dot={false}
                    activeDot={{ r: 4 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        ) : (
          <div className="h-44 flex flex-col items-center justify-center text-slate-600 text-center border border-dashed border-slate-800 rounded-xl">
            <Play className="w-8 h-8 text-slate-700 animate-pulse mb-2" />
            <p className="text-xs font-bold">Lab Engine Primed</p>
            <p className="text-[10px] max-w-xs mt-1">Select any institutional ticker above and click "Execute Backtest" to render mock walk-forward equity validation models.</p>
          </div>
        )}
      </div>
    </div>
  );
}
