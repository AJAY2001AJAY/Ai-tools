/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MarketAsset } from '../types';
import { Search, TrendingUp, TrendingDown, Target, Zap, ShieldCheck } from 'lucide-react';

interface MarketScannerProps {
  assets: MarketAsset[];
  onTradeSelect: (symbol: string, type: 'BUY' | 'SELL') => void;
}

export default function MarketScannerWidget({ assets, onTradeSelect }: MarketScannerProps) {
  const [filter, setFilter] = useState<'ALL' | 'Gold/Silver' | 'Forex' | 'Indices' | 'Crypto'>('ALL');
  const [search, setSearch] = useState('');

  const filtered = assets.filter(a => {
    const matchCat = filter === 'ALL' || a.category === filter;
    const matchSearch = a.symbol.toLowerCase().includes(search.toLowerCase()) || a.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
      {/* Search and Filters Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
            <span className="w-1.5 h-3.5 bg-teal-500 rounded-full inline-block"></span>
            <span>Real-time Market Matrix</span>
          </h3>
          <p className="text-xs text-slate-400">Institutional asset scanner updating via multi-broker bridge</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Search field */}
          <div className="relative flex-grow md:flex-grow-0">
            <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ticker..."
              className="bg-slate-950 border border-slate-800 text-xs text-slate-200 px-3 py-1.5 pl-8 rounded w-full md:w-40 focus:outline-none focus:border-teal-500 transition"
            />
          </div>
          {/* Category Filters */}
          {(['ALL', 'Gold/Silver', 'Forex', 'Indices', 'Crypto'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-2 py-1 rounded text-xs font-mono transition cursor-pointer ${
                filter === cat 
                  ? 'bg-teal-500/10 border border-teal-500 text-teal-400' 
                  : 'bg-slate-950/60 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Assets Matrix Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-2.5 font-medium">SYMBOL/NAME</th>
              <th className="py-2.5 text-right font-medium">LIVE PRICE</th>
              <th className="py-2.5 text-right font-medium">24H CHANGE</th>
              <th className="py-2.5 text-center font-medium">SMC STRUCTURE</th>
              <th className="py-2.5 text-right font-medium">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(asset => {
              const isUp = asset.change24h >= 0;
              return (
                <tr key={asset.symbol} className="border-b border-slate-800/50 hover:bg-slate-950/40 transition">
                  {/* Name and Symbol */}
                  <td className="py-3">
                    <div className="font-bold text-slate-200">{asset.symbol}</div>
                    <div className="text-[10px] text-slate-500">{asset.name}</div>
                  </td>
                  {/* Rate */}
                  <td className="py-3 text-right font-semibold text-slate-200">
                    {asset.price}
                  </td>
                  {/* Pct change */}
                  <td className="py-3 text-right">
                    <span className={`inline-flex items-center space-x-0.5 font-bold ${isUp ? 'text-emerald-400' : 'text-rose-500'}`}>
                      {isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      <span>{isUp ? '+' : ''}{asset.change24h}%</span>
                    </span>
                  </td>
                  {/* Smart money concept flags */}
                  <td className="py-3">
                    <div className="flex items-center justify-center space-x-1">
                      {asset.smcDetections.bos && (
                        <span className="px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-400 font-bold rounded">
                          BOS
                        </span>
                      )}
                      {asset.smcDetections.choch && (
                        <span className="px-1.5 py-0.5 bg-teal-500/10 border border-teal-500/20 text-[9px] text-teal-400 font-bold rounded">
                          CHOCH
                        </span>
                      )}
                      {asset.smcDetections.fvg && (
                        <span className="px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-[9px] text-amber-400 font-bold rounded">
                          FVG
                        </span>
                      )}
                      {asset.smcDetections.orderBlock && (
                        <span className="px-1.5 py-0.5 bg-purple-500/10 border border-purple-500/20 text-[9px] text-purple-400 font-bold rounded">
                          OB
                        </span>
                      )}
                      {!asset.smcDetections.bos && !asset.smcDetections.choch && !asset.smcDetections.fvg && (
                        <span className="text-slate-600 text-[10px]">Range Bound</span>
                      )}
                    </div>
                  </td>
                  {/* Direct transaction triggers */}
                  <td className="py-3 text-right">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => onTradeSelect(asset.symbol, 'BUY')}
                        className="bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 border border-emerald-500/20 px-2 py-1 rounded text-[10px] font-bold transition cursor-pointer"
                      >
                        BUY
                      </button>
                      <button
                        onClick={() => onTradeSelect(asset.symbol, 'SELL')}
                        className="bg-rose-500/15 hover:bg-rose-500 text-rose-400 hover:text-slate-100 border border-rose-500/20 px-2 py-1 rounded text-[10px] font-bold transition cursor-pointer"
                      >
                        SELL
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="py-4 text-center text-slate-500 text-xs">No matching tickers scanned</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Smart Money Concepts Scanner Live Log */}
      <div className="bg-slate-950 p-3.5 rounded border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-teal-400">
          <span className="flex items-center space-x-1">
            <Zap className="w-3.5 h-3.5" />
            <span>Smart Money Liquidity Scanner</span>
          </span>
          <span className="text-slate-500 font-mono text-[9px]">SMC V4 Active</span>
        </div>
        <ul className="text-[10px] text-slate-400 space-y-1.5 leading-relaxed">
          <li className="flex items-start space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1 inline-block"></span>
            <span><strong>XAUUSD:</strong> Unresolved FVG Fair Value Gap verified at <strong>$2322.40 - $2328.60</strong>. High probability liquidity zone.</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1 inline-block"></span>
            <span><strong>EURUSD:</strong> BOS bullish structure validated with robust 1:3 OTE (Optimal Trade Entry) matrix.</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1 inline-block"></span>
            <span><strong>BTCUSD:</strong> Order Block detected on 4-Hour interval near <strong>$64,900.00</strong>. Auto execution risk: LOW.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
