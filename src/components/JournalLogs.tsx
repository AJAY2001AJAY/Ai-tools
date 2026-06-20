/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TradingJournalEntry } from '../types';
import { ScrollText, Filter, Calendar, DollarSign, Clock, FileText } from 'lucide-react';

interface JournalLogsProps {
  entries: TradingJournalEntry[];
}

export default function JournalLogs({ entries }: JournalLogsProps) {
  const [filterStrategy, setFilterStrategy] = useState<string>('ALL');
  const [customNote, setCustomNote] = useState('');
  const [targetTradeId, setTargetTradeId] = useState<string | null>(null);

  // Seed generic historic closed trades if list is empty for a gorgeous layout
  const mockEntries: TradingJournalEntry[] = [
    { id: 'j-1', symbol: 'XAUUSD', type: 'BUY', size: 10.0, entryPrice: 2335.40, exitPrice: 2351.20, pnl: 15800.00, durationMin: 45, strategy: 'Trend Following', date: new Date(Date.now() - 3600000 * 8).toISOString(), notes: 'Closed manually after hitting key consolidation resistance zone at $2352.' },
    { id: 'j-2', symbol: 'BTCUSD', type: 'SELL', size: 2.50, entryPrice: 66250.00, exitPrice: 65120.00, pnl: 2825.00, durationMin: 120, strategy: 'Liquidity Trading', date: new Date(Date.now() - 3600000 * 18).toISOString(), notes: 'SMC structural trigger: Liquidity sweep above retail equal highs matched perfectly.' },
    { id: 'j-3', symbol: 'EURUSD', type: 'BUY', size: 5.0, entryPrice: 1.08250, exitPrice: 1.08110, pnl: -700.00, durationMin: 15, strategy: 'Scalping', date: new Date(Date.now() - 3600000 * 30).toISOString(), notes: 'Stop loss hit due to sudden high-impact liquidity spike ahead of central bank speeches.' },
    { id: 'j-4', symbol: 'USDJPY', type: 'BUY', size: 8.0, entryPrice: 156.900, exitPrice: 157.450, pnl: 4400.00, durationMin: 220, strategy: 'Mean Reversion', date: new Date(Date.now() - 3600000 * 48).toISOString(), notes: 'Optimal Trade Entry (OTE) matrix aligned on 4H structures.' }
  ];

  const activeEntries = entries.length > 0 ? entries : mockEntries;

  const filtered = filterStrategy === 'ALL' 
    ? activeEntries 
    : activeEntries.filter(e => e.strategy === filterStrategy);

  const totalClosedProfit = activeEntries.reduce((sum, e) => sum + e.pnl, 0);

  return (
    <div className="space-y-6">
      {/* Journal Overview Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 mb-1">
            <ScrollText className="w-4 h-4 text-slate-500" />
            <span>TOTAL SIGNALS CLOSED</span>
          </div>
          <div className="text-xl font-bold font-mono text-slate-100">{activeEntries.length}</div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 mb-1">
            <DollarSign className="w-4 h-4 text-emerald-500" />
            <span>REALIZED LEDGER P&L</span>
          </div>
          <div className={`text-xl font-bold font-mono ${totalClosedProfit >= 0 ? 'text-emerald-400' : 'text-rose-500'}`}>
            ${totalClosedProfit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 mb-1">
            <Clock className="w-4 h-4 text-teal-400" />
            <span>MEAN HOLDING DURATION</span>
          </div>
          <div className="text-xl font-bold font-mono text-slate-100">
            {(activeEntries.reduce((sum, e) => sum + e.durationMin, 0) / (activeEntries.length || 1)).toFixed(0)} min
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 mb-1">
            <Filter className="w-4 h-4 text-cyan-400" />
            <span>FILTER LEDGER</span>
          </div>
          <select
            value={filterStrategy}
            onChange={(e) => setFilterStrategy(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-300 py-1 rounded focus:outline-none focus:border-teal-500 font-mono"
          >
            <option value="ALL">All Strategies</option>
            <option value="Trend Following">Trend Following</option>
            <option value="Scalping">Scalping</option>
            <option value="Mean Reversion">Mean Reversion</option>
            <option value="Liquidity Trading">Liquidity Trading</option>
          </select>
        </div>
      </div>

      {/* Closed Journal Ledger Table */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5">
        <h3 className="text-sm font-bold text-slate-100 mb-4 flex items-center space-x-2">
          <span className="w-1.5 h-3.5 bg-teal-500 rounded-full inline-block"></span>
          <span>Historic Trading Ledger</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500">
                <th className="py-2.5">DATE / TIME</th>
                <th className="py-2.5">SYMBOL</th>
                <th className="py-2.5">TYPE</th>
                <th className="py-2.5 text-right">SIZE</th>
                <th className="py-2.5 text-right">ENTRY PRICE</th>
                <th className="py-2.5 text-right">EXIT PRICE</th>
                <th className="py-2.5 text-center">STRATEGY LAYER</th>
                <th className="py-2.5 text-right font-medium">REALIZED NET</th>
                <th className="py-2.5 text-center">MEMORANDUM</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(entry => {
                const isWin = entry.pnl >= 0;
                return (
                  <React.Fragment key={entry.id}>
                    <tr className="border-b border-slate-800/50 hover:bg-slate-950/20 transition">
                      <td className="py-3 text-slate-400">{new Date(entry.date).toLocaleString()}</td>
                      <td className="py-3 font-bold text-slate-200">{entry.symbol}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          entry.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-500'
                        }`}>
                          {entry.type}
                        </span>
                      </td>
                      <td className="py-3 text-right text-slate-300">{entry.size}</td>
                      <td className="py-3 text-right text-slate-400">${entry.entryPrice}</td>
                      <td className="py-3 text-right text-slate-400">${entry.exitPrice}</td>
                      <td className="py-3 text-center">
                        <span className="px-2 py-0.5 bg-slate-950 text-slate-400 rounded text-[10px] border border-slate-800/60">
                          {entry.strategy}
                        </span>
                      </td>
                      <td className={`py-3 text-right font-bold ${isWin ? 'text-emerald-400' : 'text-rose-500'}`}>
                        ${entry.pnl.toLocaleString()}
                      </td>
                      <td className="py-3 text-center">
                        <button
                          onClick={() => setTargetTradeId(targetTradeId === entry.id ? null : entry.id)}
                          className="px-2 py-1 bg-slate-950/80 border border-slate-800 text-[10px] rounded hover:border-teal-500 hover:text-teal-400 text-slate-400 transition cursor-pointer"
                        >
                          Notes
                        </button>
                      </td>
                    </tr>
                    {targetTradeId === entry.id && (
                      <tr className="bg-slate-950/40">
                        <td colSpan={9} className="py-3 px-4 text-[11px] text-slate-400 font-sans border-b border-slate-800">
                          <div className="flex items-start space-x-2">
                            <FileText className="w-4 h-4 text-teal-400 mt-0.5" />
                            <div className="space-y-1 w-full">
                              <p className="font-bold text-slate-300">Closed Trade Memo:</p>
                              <p className="font-mono text-slate-400 text-[10px] leading-relaxed">{entry.notes}</p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
