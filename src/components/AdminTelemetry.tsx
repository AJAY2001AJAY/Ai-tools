/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Cpu, Server, Database, ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';
import { CyberSecurityLog } from '../types';

interface AdminTelemetryProps {
  logs: CyberSecurityLog[];
}

export default function AdminTelemetry({ logs }: AdminTelemetryProps) {
  const [rebootingNode, setRebootingNode] = useState<string | null>(null);

  const nodes = [
    { name: 'Nvidia H100 Tensor-Node Alpha', task: 'Reinforcement Learning Models', load: '64%', temp: '71°C', status: 'ACTIVE' },
    { name: 'Nvidia A100 Tensor-Node Beta', task: 'SMC structural geometry detection', load: '32%', temp: '64°C', status: 'ACTIVE' },
    { name: 'Nvidia H100 Tensor-Node Gamma', task: 'Gemini Agent coordination orchestrator', load: '12%', temp: '54°C', status: 'STANDBY' }
  ];

  const dbPools = [
    { name: 'PostgreSQL Pool', detail: 'Primary financial accounting ledgers', latency: '4ms', status: 'CONNECTED' },
    { name: 'MongoDB Stack', detail: 'Unstructured historic economic sentiments logs', latency: '12ms', status: 'CONNECTED' },
    { name: 'Pinecone RAG Node', detail: 'Multi-Agent continuous memories vector storage', latency: '18ms', status: 'CONNECTED' }
  ];

  const triggerNodeReboot = (name: string) => {
    setRebootingNode(name);
    setTimeout(() => {
      setRebootingNode(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Infrastructure Node clusters */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Cpu className="w-5 h-5 text-teal-400" />
            <span>Dedicated GPU Tensor Nodes Cluster</span>
          </h3>
          <p className="text-xs text-slate-400">Hardware backing deep neural structures and walk forward genetic testing</p>

          <div className="space-y-3 pt-2">
            {nodes.map(node => (
              <div key={node.name} className="bg-slate-950 p-3.5 rounded border border-slate-800 flex items-center justify-between text-xs font-mono">
                <div className="space-y-1">
                  <div className="font-bold text-slate-200">{node.name}</div>
                  <div className="text-[10px] text-slate-400">Allocated Action: {node.task}</div>
                </div>

                <div className="flex items-center space-x-4 text-right">
                  <div>
                    <div className="text-[10px] text-slate-400">Load: {node.load}</div>
                    <div className="text-[9px] text-slate-500">Temp: {node.temp}</div>
                  </div>

                  <button
                    onClick={() => triggerNodeReboot(node.name)}
                    className="bg-slate-900 hover:bg-slate-800 text-teal-400 border border-slate-800 px-2.5 py-1 rounded text-[10px] uppercase font-bold transition flex items-center space-x-1 cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${rebootingNode === node.name ? 'animate-spin text-amber-400' : ''}`} />
                    <span>{rebootingNode === node.name ? 'rebooting' : 'cycle'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Database replication & RAG storage pools */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Database className="w-5 h-5 text-teal-400" />
            <span>Structured & Vector Database Pools</span>
          </h3>
          <p className="text-xs text-slate-400">Database channels syncing accounting journals and RAG memory files</p>

          <div className="space-y-3 pt-2">
            {dbPools.map(pool => (
              <div key={pool.name} className="bg-slate-950 p-3.5 rounded border border-slate-800 flex items-center justify-between text-xs font-mono">
                <div className="space-y-0.5">
                  <div className="font-bold text-slate-200 flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{pool.name}</span>
                  </div>
                  <div className="text-[10px] text-slate-500">{pool.detail}</div>
                </div>

                <div className="text-right text-[10px]">
                  <span className="text-slate-400">Latency: {pool.latency}</span>
                  <div className="text-[9px] text-emerald-400 font-bold uppercase mt-0.5">Pool Alive</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cyber Security and Defense Logs */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-5">
        <h3 className="text-sm font-bold text-slate-100 mb-4 flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-teal-400" />
          <span>Hedge Fund Cybersecurity Mitigation Logs</span>
        </h3>

        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {logs.map(log => (
            <div key={log.id} className="bg-slate-950 px-4 py-2.5 rounded border border-slate-800/60 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center space-x-3">
                <span className={`w-2 h-2 rounded-full ${
                  log.severity === 'CRITICAL' ? 'bg-rose-500 animate-ping' : log.severity === 'WARNING' ? 'bg-amber-400' : 'bg-slate-500'
                }`} />
                <div>
                  <div className="text-slate-300 font-semibold">{log.event}</div>
                  <div className="text-[10px] text-slate-500">{new Date(log.timestamp).toLocaleTimeString()} • Component: {log.component}</div>
                </div>
              </div>

              <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-400 font-bold uppercase rounded">
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
