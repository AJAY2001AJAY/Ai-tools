/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { EconomicEvent } from '../types';
import { Calendar, Globe2, AlertCircle, Info } from 'lucide-react';

export default function EconomicCalendarList() {
  const events: EconomicEvent[] = [
    { id: 'ev-1', time: '13:30 UTC', currency: 'USD', event: 'Core CPI Consumer Inflation Index (MoM)', impact: 'HIGH', previous: '3.4%', forecast: '3.3%', actual: '3.2%' },
    { id: 'ev-2', time: '14:45 UTC', currency: 'EUR', event: 'ECB Refinancing Interest Rate Decision', impact: 'HIGH', previous: '4.25%', forecast: '4.00%', actual: null },
    { id: 'ev-3', time: '17:00 UTC', currency: 'GBP', event: 'Governor Bailey speech on Liquidity Rules', impact: 'MEDIUM', previous: 'N/A', forecast: 'N/A', actual: null },
    { id: 'ev-4', time: '20:15 UTC', currency: 'USD', event: 'Federal Reserve Chairman Press Conference', impact: 'HIGH', previous: 'N/A', forecast: 'N/A', actual: null },
    { id: 'ev-5', time: 'Tomorrow', currency: 'JPY', event: 'Bank of Japan Monetary Policy Statement', impact: 'MEDIUM', previous: '0.10%', forecast: '0.10%', actual: null }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
      {/* Calendar Header info */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-teal-400" />
            <span>Macroeconomic Event Horizon</span>
          </h3>
          <p className="text-xs text-slate-400">Global volatility catalysts scanned on-the-fly autonomously</p>
        </div>
        <span className="flex items-center space-x-1 font-mono text-[9px] text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
          <Globe2 className="w-3.5 h-3.5" />
          <span>UTC GLOBAL</span>
        </span>
      </div>

      {/* Calendar Table Grid */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-500">
              <th className="py-2.5">TIME</th>
              <th className="py-2.5">CURRENCY</th>
              <th className="py-2.5">EVENT</th>
              <th className="py-2.5 text-center">IMPACT LEVEL</th>
              <th className="py-2.5 text-right">PREVIOUS</th>
              <th className="py-2.5 text-right">FORECAST</th>
              <th className="py-2.5 text-right">RELEASED ACTUAL</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev, idx) => {
              const isHigh = ev.impact === 'HIGH';
              return (
                <tr key={ev.id} className="border-b border-slate-800/40 hover:bg-slate-950/20 transition">
                  <td className="py-3 text-slate-400">{ev.time}</td>
                  <td className="py-3 font-bold text-slate-200">{ev.currency}</td>
                  <td className="py-3 text-slate-300 max-w-xs truncate">{ev.event}</td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isHigh ? 'bg-rose-500/10 text-rose-400 border border-rose-500/10' : 'bg-amber-500/10 text-amber-500 border border-amber-500/10'
                    }`}>
                      {ev.impact}
                    </span>
                  </td>
                  <td className="py-3 text-right text-slate-400">{ev.previous}</td>
                  <td className="py-3 text-right text-slate-300">{ev.forecast}</td>
                  <td className={`py-3 text-right font-bold ${ev.actual ? 'text-emerald-400' : 'text-slate-600'}`}>
                    {ev.actual || 'PENDING'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Volatility Warning Alert */}
      <div className="bg-amber-500/5 p-4 rounded-lg flex items-start space-x-3 border border-amber-500/15">
        <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
        <div className="text-xs text-slate-400 leading-relaxed font-sans">
          <p className="font-bold text-slate-200">High volatility warning on USD assets</p>
          <p className="text-[11px] mt-0.5">
            The upcoming Federal Reserve Chairman Speech at 20:15 UTC is categorized as critical. The Risk Manager Agent is configured to auto-hedge open GoldSpot exposure positions 10 minutes prior to execution.
          </p>
        </div>
      </div>
    </div>
  );
}
