/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TradingPosition, PortfolioStats } from '../types';
import { TrendingUp, TrendingDown, Trash2, ShieldCheck, Percent, Layers, Landmark } from 'lucide-react';

interface PortfolioCenterProps {
  stats: PortfolioStats;
  positions: TradingPosition[];
  onClosePosition: (id: string) => void;
}

export default function PortfolioCenter({ stats, positions, onClosePosition }: PortfolioCenterProps) {
  return (
    <div className="space-y-6">
      {/* Portfolio Balance Metrics Widget Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Landmark, title: 'ACCOUNT BALANCE', val: `$${stats.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, detail: 'Settled Liquid Capital', color: 'text-slate-100' },
          { icon: Layers, title: 'ACCOUNT EQUITY', val: `$${stats.equity.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, detail: 'Unrealized Valuations', color: stats.pnl >= 0 ? 'text-emerald-400' : 'text-rose-500' },
          { icon: ShieldCheck, title: 'FREE MARGIN', val: `$${stats.freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, detail: 'Trading purchasing power', color: 'text-cyan-400' },
          { icon: Percent, title: 'DAILY LOSS MATRIX', val: `${stats.dailyDrawdownPercent.toFixed(2)}%`, detail: 'Daily drawdown limit: 5%', color: stats.dailyDrawdownPercent > 4 ? 'text-rose-500' : 'text-slate-350' }
        ].map((item, idx) => (
          <div key={idx} className="bg-[#08090d]/90 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-wider text-slate-500 mb-1">
              <span>{item.title}</span>
              <item.icon className="w-4 h-4 text-slate-500" />
            </div>
            <div className={`text-base md:text-lg font-mono font-bold ${item.color}`}>
              {item.val}
            </div>
            <p className="text-[10px] text-slate-500 mt-1">{item.detail}</p>
          </div>
        ))}
      </div>

      {/* Margin and Exposure Status Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#08090d]/90 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold text-slate-200">Used vs. Free Margin allocation</h4>
            <span className="text-[10px] text-slate-400 font-mono">1:{stats.marginLevel}% Level</span>
          </div>
          <div className="w-full bg-[#050608] rounded-full h-2.5 overflow-hidden border border-slate-850">
            <div 
              className="bg-cyan-500 h-full transition-all duration-500 glow-cyan" 
              style={{ width: `${Math.min((stats.usedMargin / (stats.balance || 1)) * 100, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-slate-500">
            <span>Used Margin: ${stats.usedMargin.toLocaleString()} / $1,000,000 limit</span>
            <span>Unused Capacity: {((stats.freeMargin / stats.equity) * 100).toFixed(0)}% available</span>
          </div>
        </div>

        <div className="bg-[#08090d]/90 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold text-slate-200">Active Exposure Matrix</h4>
            <span className="text-[10px] text-cyan-400 font-mono">Dynamic autoshield active</span>
          </div>
          <div className="w-full bg-[#050608] rounded-full h-2.5 overflow-hidden border border-slate-850">
            <div 
              className="bg-emerald-550 h-full transition-all duration-500" 
              style={{ width: `${Math.min(positions.length * 12.5, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-slate-500">
            <span>Active orders: {positions.length} / 8 allowable</span>
            <span>Hedge Auto-Shield: {positions.length > 5 ? 'ON' : 'OFF'}</span>
          </div>
        </div>
      </div>

      {/* Open Positions Table */}
      <div className="bg-[#08090d]/90 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
              <span className="w-1.5 h-3.5 bg-cyan-500 rounded-full inline-block"></span>
              <span>Active Order Book ({positions.length})</span>
            </h3>
            <p className="text-xs text-slate-400 font-mono">Consolidated institutional paper trade portfolio state</p>
          </div>
          {positions.length > 0 && (
            <div className={`text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#050608] border border-slate-800 ${
              positions.reduce((sum, p) => sum + p.pnl, 0) >= 0 ? 'text-emerald-400' : 'text-rose-500'
            }`}>
              Total P&L: ${positions.reduce((sum, p) => sum + p.pnl, 0).toLocaleString()}
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500">
                <th className="py-2.5">POSITION ID</th>
                <th className="py-2.5">SYMBOL</th>
                <th className="py-2.5">DIRECTION</th>
                <th className="py-2.5 text-right">SIZE</th>
                <th className="py-2.5 text-right">ENTRY</th>
                <th className="py-2.5 text-right">MARK</th>
                <th className="py-2.5 text-center">SL / TP LIMITS</th>
                <th className="py-2.5 text-right">UNREALIZED P&L</th>
                <th className="py-2.5 text-right">DISPOSE</th>
              </tr>
            </thead>
            <tbody>
              {positions.map(pos => {
                const isProfit = pos.pnl >= 0;
                return (
                  <tr key={pos.id} className="border-b border-slate-800/40 hover:bg-[#0c0d12]/60 transition">
                    <td className="py-3 text-slate-500">{pos.id.slice(0, 10)}</td>
                    <td className="py-3 font-bold text-slate-200">{pos.symbol}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        pos.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' : 'bg-rose-500/10 text-rose-500 border border-rose-500/10'
                      }`}>
                        {pos.type}
                      </span>
                    </td>
                    <td className="py-3 text-right text-slate-350">{pos.size}</td>
                    <td className="py-3 text-right text-slate-400">{pos.entryPrice}</td>
                    <td className="py-3 text-right text-slate-400">{pos.currentPrice}</td>
                    <td className="py-3 text-center text-[10px] text-slate-500">
                      {pos.slPrice ? `SL: $${pos.slPrice}` : 'SL: NONE'} | {pos.tpPrice ? `TP: $${pos.tpPrice}` : 'TP: NONE'}
                    </td>
                    <td className={`py-3 text-right font-bold ${isProfit ? 'text-emerald-400' : 'text-rose-500'}`}>
                      ${pos.pnl.toLocaleString()}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => onClosePosition(pos.id)}
                        className="p-1 px-2 border border-rose-900/40 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-slate-100 rounded text-[10px] transition cursor-pointer flex items-center space-x-1 ml-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>LIQUIDATE</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
              {positions.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-6 text-center text-slate-500 text-xs">No active positions currently held under paper simulation</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
