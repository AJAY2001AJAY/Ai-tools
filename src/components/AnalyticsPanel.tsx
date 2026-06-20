/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { AreaChart, Area } from 'recharts';
import { Award, Zap, Activity, ShieldAlert, LineChart } from 'lucide-react';

export default function AnalyticsPanel() {
  const barData = [
    { name: 'Jan', profit: 45000, loss: 12000 },
    { name: 'Feb', profit: 54000, loss: 18000 },
    { name: 'Mar', profit: 68000, loss: 8000 },
    { name: 'Apr', profit: 32000, loss: 24000 },
    { name: 'May', profit: 79000, loss: 15400 },
    { name: 'Jun', profit: 89000, loss: 9000 }
  ];

  const curveData = [
    { month: 'Jan', balance: 1000000 },
    { month: 'Feb', balance: 1042000 },
    { month: 'Mar', balance: 1098000 },
    { month: 'Apr', balance: 1084000 },
    { month: 'May', balance: 1147000 },
    { month: 'Jun', balance: 1227000 }
  ];

  return (
    <div className="space-y-6">
      {/* Analytics scorecard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { icon: Award, label: 'SHARPE ADAPTIVE INDEX', val: '2.84', desc: 'S&P 500 benchmark: 1.1' },
          { icon: Zap, label: 'PROFIT HIT FACTOR', val: '1.92x', desc: 'Institutional ratio' },
          { icon: Activity, label: 'MAX ACC Drawdown Limit', val: '4.85%', desc: 'Safe target: under 5%' },
          { icon: LineChart, label: 'WIN RATE EFFICIENCY', val: '64.5%', desc: 'Verified across signals' }
        ].map((item, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800/80 rounded-xl p-5">
            <div className="flex items-center space-x-2 text-[10px] font-mono uppercase text-slate-500 mb-1">
              <item.icon className="w-4 h-4 text-teal-400" />
              <span>{item.label}</span>
            </div>
            <div className="text-xl font-bold font-mono text-slate-100">{item.val}</div>
            <p className="text-[10px] text-slate-500 mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Ret performance breakdown */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
          <div>
            <h4 className="text-xs font-bold font-mono uppercase text-slate-300">Monthly Returns breakdown ($ USD)</h4>
            <p className="text-[10px] text-slate-500 font-mono">Performance metrics for current H1 period</p>
          </div>
          <div className="h-64 bg-slate-950 p-4 rounded-lg border border-slate-800">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
                <YAxis stroke="#64748b" fontSize={9} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                  labelStyle={{ color: '#94a3b8', fontFamily: 'monospace', fontSize: '11px' }}
                />
                <Bar dataKey="profit" name="Gross Profit" fill="#10b981" radius={[3, 3, 0, 0]} />
                <Bar dataKey="loss" name="Gross Loss" fill="#f43f5e" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Growth Curve breakdown */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
          <div>
            <h4 className="text-xs font-bold font-mono uppercase text-slate-300">Equity Asset compounding trend</h4>
            <p className="text-[10px] text-slate-500 font-mono">Simulated growth starting with $1,000,000 baseline reserves</p>
          </div>
          <div className="h-64 bg-slate-950 p-4 rounded-lg border border-slate-800">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={curveData} margin={{ top: 10, right: 10, left: 15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={9} />
                <YAxis stroke="#64748b" fontSize={9} domain={[950000, 1300000]} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                  labelStyle={{ color: '#94a3b8', fontFamily: 'monospace', fontSize: '11px' }}
                />
                <defs>
                  <linearGradient id="colorEq" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="balance" name="Hedge Portfolio" stroke="#14b8a6" strokeWidth={2} fillOpacity={1} fill="url(#colorEq)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
