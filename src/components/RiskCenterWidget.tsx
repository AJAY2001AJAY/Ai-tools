/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Scale, AlertTriangle, HelpCircle, Activity, Power, TrendingUp, AlertOctagon, RefreshCw, Zap } from 'lucide-react';

interface RiskCenterProps {
  leverage: number;
  broker: string;
  onUpdateSettings: (settings: { leverage?: number; broker?: string }) => void;
  pauseSettings: {
    dailyProfitTarget: number;
    currentDailyProfit: number;
    consecutiveLossLimit: number;
    consecutiveLossCount: number;
    isPaused: boolean;
    pauseReason: string;
    newsHighImpactActive: boolean;
  };
  onUpdatePauseSettings: (updates: {
    dailyProfitTarget?: number;
    consecutiveLossLimit?: number;
    newsHighImpactActive?: boolean;
    isPaused?: boolean;
  }) => void;
}

export default function RiskCenterWidget({ 
  leverage, 
  broker, 
  onUpdateSettings,
  pauseSettings,
  onUpdatePauseSettings
}: RiskCenterProps) {
  const [dailyLossLimit, setDailyLossLimit] = useState(5.0); // 5.0%
  const [maxDrawdown, setMaxDrawdown] = useState(10.0); // 10.0%
  const [autoHedge, setAutoHedge] = useState(true);
  const [exposureFactor, setExposureFactor] = useState(1.5); // 1.5%

  return (
    <div className="space-y-6">
      {/* AUTONOMOUS PAUSE CONTROL CENTER (SENSORS & THRESHOLDS) */}
      <div className="bg-[#0b0d13] border border-amber-500/20 rounded-xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <ShieldCheck className="w-48 h-48 text-teal-400" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/60 pb-5 mb-5">
          <div>
            <span className="inline-block text-[9px] uppercase font-mono bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2.5 py-0.5 rounded-full font-bold">
              Autonomous Throttles
            </span>
            <h2 className="text-base font-bold text-slate-100 flex items-center space-x-2 mt-1">
              <Zap className="w-5 h-5 text-amber-500 animate-pulse" />
              <span>APEX QUANTUM AUTONOMOUS SUSPENSION & PAUSE SYSTEM</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              The AI Core actively monitors macro parameters and halts trading instantly to shield proprietor capital when targets are satisfied.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onUpdatePauseSettings({ isPaused: false })}
              className={`font-mono text-[10px] font-extrabold px-3.5 py-2.5 rounded transition flext items-center space-x-1 border cursor-pointer uppercase ${
                pauseSettings.isPaused 
                ? 'bg-amber-500 border-amber-600 text-slate-950 hover:bg-amber-400' 
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
              }`}
            >
              <span>{pauseSettings.isPaused ? '⚠️ Override Suspension & Resume' : '✅ Active Executing'}</span>
            </button>
          </div>
        </div>

        {/* Dynamic status overview display tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Target 1: Daily Profit */}
          <div className={`p-4 rounded-lg border flex flex-col justify-between space-y-4 transition ${
            pauseSettings.currentDailyProfit >= pauseSettings.dailyProfitTarget 
              ? 'bg-emerald-500/10 border-emerald-500/30' 
              : 'bg-slate-950 border-slate-800'
          }`}>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-tighter font-mono">1. DAILY PROFIT TARGET</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Secure winnings & pause</p>
              </div>
              <TrendingUp className={`w-4 h-4 ${
                pauseSettings.currentDailyProfit >= pauseSettings.dailyProfitTarget ? 'text-emerald-400 animate-bounce' : 'text-slate-500'
              }`} />
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400 uppercase">Input Threshold:</span>
                <span className="text-teal-400 font-black">${pauseSettings.dailyProfitTarget.toLocaleString()} USD</span>
              </div>
              {/* slider */}
              <input
                type="range"
                min="5000"
                max="50000"
                step="2500"
                value={pauseSettings.dailyProfitTarget}
                onChange={(e) => onUpdatePauseSettings({ dailyProfitTarget: parseInt(e.target.value) })}
                className="w-full h-1 bg-slate-800 rounded accent-teal-400 cursor-ew-resize appearance-none"
              />
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-slate-500">Min: $5,000</span>
                <span className="text-slate-500">Max: $50,000</span>
              </div>

              <div className="bg-slate-900/60 p-2 rounded-md border border-slate-800/40 mt-1 flex justify-between items-center text-[10px] font-mono">
                <span className="text-slate-400">SESSION REALIZED:</span>
                <span className={`font-bold ${
                  pauseSettings.currentDailyProfit >= pauseSettings.dailyProfitTarget ? 'text-emerald-400' : 'text-slate-200'
                }`}>
                  ${pauseSettings.currentDailyProfit.toLocaleString()} USD
                </span>
              </div>
            </div>

            {pauseSettings.currentDailyProfit >= pauseSettings.dailyProfitTarget && (
              <div className="text-[10px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 p-2 rounded-md text-center font-bold uppercase font-mono">
                🎉 TARGET REACHED: FIXED LOCK-OUT ACTIVE
              </div>
            )}
          </div>

          {/* Target 2: Consecutive Losses */}
          <div className={`p-4 rounded-lg border flex flex-col justify-between space-y-4 transition ${
            pauseSettings.consecutiveLossCount >= pauseSettings.consecutiveLossLimit 
              ? 'bg-rose-500/10 border-rose-500/30 font-mono text-[10px]' 
              : 'bg-slate-950 border-slate-800 font-mono text-[10px]'
          }`}>
            <div className="flex justify-between items-start font-sans">
              <div>
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-tighter font-mono">2. CONSECUTIVE LOSSES LIMIT</h4>
                <p className="text-[10px] text-slate-400 mt-0.5 font-sans">Halt system after losses to prevent drawdown</p>
              </div>
              <AlertOctagon className={`w-4 h-4 ${
                pauseSettings.consecutiveLossCount >= pauseSettings.consecutiveLossLimit ? 'text-rose-400 animate-pulse' : 'text-slate-500'
              }`} />
            </div>

            <div className="space-y-2 pt-1 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">MAX ALLOWABLE LOSSES:</span>
                <span className="text-rose-400 font-black">{pauseSettings.consecutiveLossLimit} In-A-Row</span>
              </div>
              {/* slider */}
              <input
                type="range"
                min="2"
                max="8"
                step="1"
                value={pauseSettings.consecutiveLossLimit}
                onChange={(e) => onUpdatePauseSettings({ consecutiveLossLimit: parseInt(e.target.value) })}
                className="w-full h-1 bg-slate-800 rounded accent-rose-400 cursor-ew-resize appearance-none"
              />
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-500">Min: 2 losses</span>
                <span className="text-slate-500">Max: 8 losses</span>
              </div>

              <div className="bg-slate-900/60 p-2 rounded-md border border-slate-800/40 mt-1 flex justify-between items-center text-[10px]">
                <span className="text-slate-400">ACTIVE CONSECUTIVE COUNTER:</span>
                <span className={`font-bold ${
                  pauseSettings.consecutiveLossCount >= pauseSettings.consecutiveLossLimit ? 'text-rose-400' : 'text-slate-200'
                }`}>
                  {pauseSettings.consecutiveLossCount} Hits / {pauseSettings.consecutiveLossLimit}
                </span>
              </div>
            </div>

            {pauseSettings.consecutiveLossCount >= pauseSettings.consecutiveLossLimit && (
              <div className="text-[10px] bg-rose-500/15 border border-rose-500/30 text-rose-400 p-2 rounded-md text-center font-bold uppercase">
                ❌ Risk throttle matched! Trading Paused.
              </div>
            )}
          </div>

          {/* Target 3: High Impact Macro News Events */}
          <div className={`p-4 rounded-lg border flex flex-col justify-between space-y-4 transition ${
            pauseSettings.newsHighImpactActive 
              ? 'bg-amber-500/10 border-amber-500/30 text-[10px] font-mono' 
              : 'bg-slate-950 border-slate-800 text-[10px] font-mono'
          }`}>
            <div className="flex justify-between items-start font-sans">
              <div>
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-tighter font-mono">3. GEOPOLITICAL MACRO NEWS PAUSE</h4>
                <p className="text-[10px] text-slate-400 mt-0.5 font-sans">Suspend core engine around central-bank listings</p>
              </div>
              <Activity className={`w-4 h-4 ${
                pauseSettings.newsHighImpactActive ? 'text-amber-400 animate-spin' : 'text-slate-500'
              }`} />
            </div>

            <div className="space-y-4 pt-1 font-mono text-xs">
              <div className="flex justify-between items-center bg-slate-900/60 p-3 rounded border border-slate-800/40">
                <span className="text-slate-300">NEWS PAUSE TOGGLE</span>
                <button
                  onClick={() => onUpdatePauseSettings({ newsHighImpactActive: !pauseSettings.newsHighImpactActive })}
                  className={`w-12 h-6 px-1 rounded-full flex items-center transition duration-200 cursor-pointer ${
                    pauseSettings.newsHighImpactActive ? 'bg-amber-500 justify-end' : 'bg-slate-800 justify-start'
                  }`}
                >
                  <span className="w-4 h-4 bg-slate-950 rounded-full inline-block" />
                </button>
              </div>

              <p className="text-[10px] text-slate-500 leading-normal leading-relaxed">
                Matches global interest decisions, OPEC reserves announcements, and geopolitical index shifts instantly based on smart-contract triggers.
              </p>
            </div>

            {pauseSettings.newsHighImpactActive && (
              <div className="text-[10px] bg-amber-500/15 border border-amber-500/30 text-amber-400 p-2 rounded-md text-center font-bold uppercase">
                ⚠️ Central Bank block: System Paused.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Legacy Guard Rails & Correlations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Autopilot Risk Knobs & Configuration */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-teal-400" />
              <span>Broker Connection Risk</span>
            </h3>
            <p className="text-xs text-slate-400">Autopilot parameters executed in real-time by the Risk Manager Agent</p>
          </div>

          <div className="space-y-4 pt-2">
            {/* Daily Loss Limit slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">DAILY LOSS LIMIT</span>
                <span className="text-teal-400 font-bold">{dailyLossLimit}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={dailyLossLimit}
                onChange={(e) => setDailyLossLimit(parseFloat(e.target.value))}
                className="w-full accent-teal-500 cursor-ew-resize bg-slate-800 rounded-lg appearance-none h-1.5"
              />
            </div>

            {/* Max Account Drawdown limit slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">MAX ACCOUNT DRAWDOWN</span>
                <span className="text-rose-400 font-bold">{maxDrawdown}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="25"
                step="0.5"
                value={maxDrawdown}
                onChange={(e) => setMaxDrawdown(parseFloat(e.target.value))}
                className="w-full accent-rose-500 cursor-ew-resize bg-slate-800 rounded-lg appearance-none h-1.5"
              />
            </div>

            {/* Allocation multiplier slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">MAX CORRELATION ALLOCATION</span>
                <span className="text-cyan-400 font-bold">{exposureFactor}% per asset</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="5.0"
                step="0.1"
                value={exposureFactor}
                onChange={(e) => setExposureFactor(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 cursor-ew-resize bg-slate-800 rounded-lg appearance-none h-1.5"
              />
            </div>

            {/* Leverage Setup option */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono text-slate-400">MARGIN ACCOUNT LEVERAGE</label>
              <div className="grid grid-cols-4 gap-2">
                {([10, 30, 100, 500] as const).map(lev => (
                  <button
                    key={lev}
                    onClick={() => onUpdateSettings({ leverage: lev })}
                    className={`py-1 rounded text-xs font-mono font-bold transition cursor-pointer ${
                      leverage === lev 
                        ? 'bg-teal-500/10 border border-teal-500 text-teal-400' 
                        : 'bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-500'
                    }`}
                  >
                    1:{lev}
                  </button>
                ))}
              </div>
            </div>

            {/* Auto hedge toggle */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-800/40">
              <div className="text-xs font-mono text-slate-300">AUTOMATIC PORTFOLIO HEDGING</div>
              <button
                onClick={() => setAutoHedge(!autoHedge)}
                className={`w-10 h-5 px-1 rounded-full flex items-center transition duration-200 cursor-pointer ${
                  autoHedge ? 'bg-teal-500 justify-end' : 'bg-slate-800 justify-start'
                }`}
              >
                <span className="w-3.5 h-3.5 bg-slate-950 rounded-full inline-block" />
              </button>
            </div>
          </div>
        </div>

        {/* Advanced Hedging & Correlation Diagnostics */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-center text-xs font-mono">
              <h4 className="text-slate-100 font-bold flex items-center space-x-2">
                <Scale className="w-4 h-4 text-teal-400" />
                <span>Asset Correlation Diagnostic</span>
              </h4>
              <span className="text-[10px] text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10">EXPOSURE: BALANCED</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              {[
                { pair: 'XAUUSD vs. XAGUSD', corr: '+0.91', desc: 'Critical high correlation. Leverage adjusted automatically.', style: 'text-amber-500' },
                { pair: 'EURUSD vs. GBPUSD', corr: '+0.84', desc: 'Robust positive pairing. Autonomous hedging enabled.', style: 'text-emerald-400' },
                { pair: 'BTCUSD vs. ETHUSD', corr: '+0.78', desc: 'Secured. Allocator scales sizes to offset fluctuations.', style: 'text-emerald-400' },
                { pair: 'USDJPY vs. US30', corr: '-0.35', desc: 'Balanced inverse offset. Natural hedge established.', style: 'text-teal-400' }
              ].map((diag, idx) => (
                <div key={idx} className="bg-slate-950 p-3.5 rounded border border-slate-800/60 text-slate-400">
                  <div className="flex justify-between font-bold mb-1">
                    <span>{diag.pair}</span>
                    <span className={diag.style}>{diag.corr}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">{diag.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Static Hedge Risk warnings warning */}
          <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 flex items-start space-x-3">
            <AlertTriangle className="w-8 h-8 text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="space-y-1 font-sans text-xs text-slate-400">
              <p className="font-bold text-slate-200 uppercase tracking-wide">Autonomous Safety Guarantee</p>
              <p className="leading-relaxed">
                If the cumulative account loss exceeds <strong>{dailyLossLimit}%</strong> on any calendar session, the Apex Recovery Agent triggers an emergency lockdown. All active paper and copy orders are terminated, API keys are temporarily rotated, and the ecosystem switches to passive risk mitigation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
