/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AIAgent } from '../types';
import { Cpu, ShieldCheck, ChevronRight, Send, AlertCircle, Bot, HelpCircle, Activity } from 'lucide-react';

interface AITradeTerminalProps {
  onSearchAI: (prompt: string, type: string) => Promise<string>;
}

export default function AITradeTerminal({ onSearchAI }: AITradeTerminalProps) {
  const [selectedAgent, setSelectedAgent] = useState<'ceo' | 'smc' | 'strategy-builder' | 'news-impact'>('ceo');
  const [userInput, setUserInput] = useState('');
  const [intelResult, setIntelResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const agents: AIAgent[] = [
    { id: 'ceo', name: 'AI CEO Agent', role: 'System Orchestration', status: 'HEALTHY', avatar: '💻', description: 'Coordinates the entire network, monitors market shifts, and issues risk tolerance limits.', lastAction: 'Synchronized strategy models across assets.', reliability: 99.8 },
    { id: 'scanner', name: 'Market Scanner', role: 'Real-time Tick Sorter', status: 'ANALYZING', avatar: '📡', description: 'Calculates high fidelity price velocities, volatility matrices, and filters retail traps.', lastAction: 'Successfully finished rate scan for GBPUSD and US30.', reliability: 98.4 },
    { id: 'smc', name: 'Smart Money Agent', role: 'Concept Identifier', status: 'HEALTHY', avatar: '💸', description: 'Detects BOS, CHOCH, FVG, Order Blocks, Liquidity Pools, and SMT Divergence.', lastAction: 'Discovered bullish CHOCH structures on GoldSpot.', reliability: 99.2 },
    { id: 'news', name: 'News & Sentiment Agent', role: 'Economic Catalyst Parser', status: 'HEALTHY', avatar: '📰', description: 'Reads geopolitical articles and rate sheets to calculate active market confidence indicators.', lastAction: 'Parsed FED governor press transcripts.', reliability: 97.5 },
    { id: 'risk', name: 'Risk Manager Agent', role: 'Drawdown Autopilot', status: 'MONITORING', avatar: '🛡️', description: 'Checks correlation metrics, limits leverage sizes, and adjusts trailing stop margins.', lastAction: 'Reduced BTCUSD size allocation based on standard deviation.', reliability: 100 },
    { id: 'allocator', name: 'Portfolio Allocator', role: 'Mathematical Allocator', status: 'HEALTHY', avatar: '📊', description: 'Reviews Sharpe factors, runs Kelly calculations, and matches asset allocations.', lastAction: 'Recalibrated gold leverage offsets.', reliability: 98.9 },
    { id: 'strategy', name: 'Strategy Evolver', role: 'Algorithmic Optimization', status: 'ANALYZING', avatar: '🧠', description: 'Runs genetic optimizations to alter trading strategies.', lastAction: 'Tuning grid trading variables.', reliability: 98.1 },
    { id: 'execution', name: 'Execution Agent', role: 'Slippage Minimizer', status: 'HEALTHY', avatar: '⚡', description: 'Places orders safely, schedules micro-transactions, and coordinates broker API calls.', lastAction: 'Transmitted mock cTrader fill event.', reliability: 99.7 },
    { id: 'recovery', name: 'Recovery Shield', role: 'System Redundancy', status: 'HEALTHY', avatar: '🌀', description: 'Monitors API latencies, checks server metrics, and re-establishes broken handshakes.', lastAction: 'Validated OANDA bridge SSL certificate handshakes.', reliability: 100 },
    { id: 'stats', name: 'Performance Agent', role: 'Statistical Tracker', status: 'HEALTHY', avatar: '📈', description: 'Measures continuous Win Rates, Drawdown limits, and logs historic journals.', lastAction: 'Aggregated portfolio Sharpe ratio metrics.', reliability: 99.4 }
  ];

  const handleAgentInterrogation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;
    setLoading(true);
    setErrorMsg('');
    setIntelResult('');

    try {
      const response = await onSearchAI(userInput, selectedAgent);
      setIntelResult(response);
    } catch (err: any) {
      setErrorMsg('Failed to fetch response. Check server connection.');
    } finally {
      setLoading(false);
    }
  };

  const triggerQuickAdvice = async (type: string) => {
    setLoading(true);
    setErrorMsg('');
    setIntelResult('');
    try {
      let promptText = '';
      if (type === 'ceo') {
        promptText = 'What is our corporate strategic advice for trading spot Gold (XAUUSD) against current global interest fluctuations?';
      } else if (type === 'smc') {
        promptText = 'Spot any high profit retail traps or order blocks near Silver (XAGUSD) structure.';
      } else if (type === 'strategy-builder') {
        promptText = 'Suggest indicators and parameters for a world-class high-frequency Scalping strategy on Forex EURUSD.';
      } else {
        promptText = 'Analyse standard risk sentiment for BTCUSD and Crypto assets for the immediate session.';
      }
      
      const response = await onSearchAI(promptText, type);
      setIntelResult(response);
    } catch (err) {
      setErrorMsg('Simulation error retrieving advice. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 10 Agents Directory Panel */}
      <div className="lg:col-span-1 bg-slate-900 border border-slate-800/80 rounded-xl p-5 space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Bot className="w-5 h-5 text-teal-400" />
            <span>Apex Multi-Agent Network</span>
          </h3>
          <p className="text-xs text-slate-400 text-slate-500 font-mono mt-1">10 Integrated Autonomous Agents</p>
        </div>

        <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
          {agents.map(ag => {
            const isSelected = selectedAgent === ag.id || (selectedAgent === 'strategy-builder' && ag.id === 'strategy') || (selectedAgent === 'news-impact' && ag.id === 'news');
            return (
              <div 
                key={ag.id}
                onClick={() => {
                  if (ag.id === 'ceo' || ag.id === 'smc' || ag.id === 'strategy' || ag.id === 'news') {
                    setSelectedAgent(ag.id === 'strategy' ? 'strategy-builder' : ag.id === 'news' ? 'news-impact' : ag.id as any);
                  } else {
                    // fall to CEO interactive for simplicity
                    setSelectedAgent('ceo');
                  }
                }}
                className={`p-3 rounded border text-left cursor-pointer transition ${
                  isSelected 
                    ? 'bg-teal-500/10 border-teal-500/40' 
                    : 'bg-slate-950/40 border-slate-800/50 hover:bg-slate-950/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-bold text-slate-200">
                    <span className="text-sm">{ag.avatar}</span>
                    <span>{ag.name}</span>
                  </div>
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono ${
                    ag.status === 'HEALTHY' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {ag.status}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1 lines-clamp-1">{ag.description}</p>
                
                <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 mt-2 border-t border-slate-800/40 pt-1.5">
                  <span className="truncate max-w-[150px]">L: {ag.lastAction}</span>
                  <span>R: {ag.reliability}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Terminal Interface */}
      <div className="lg:col-span-2 bg-slate-900 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex justify-between items-start border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                <span className="w-1.5 h-3.5 bg-teal-500 rounded-full inline-block"></span>
                <span>Agent Interrogation Sandbox</span>
              </h3>
              <p className="text-xs text-slate-400">Direct query module triggering server-side Gemini intelligence models</p>
            </div>
            <div className="flex items-center space-x-1.5 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20 text-teal-400 text-[10px] font-mono">
              <Activity className="w-3.5 h-3.5 animate-spin" />
              <span>GEMINI SHIELD ON</span>
            </div>
          </div>

          {/* Quick Trigger Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3">
            <button 
              onClick={() => triggerQuickAdvice('ceo')}
              className="bg-slate-950 border border-slate-800 hover:border-teal-500/50 text-[10px] font-mono py-2 rounded text-slate-300 hover:text-teal-400 transition cursor-pointer"
            >
              Analyze Gold Spot
            </button>
            <button 
              onClick={() => triggerQuickAdvice('smc')}
              className="bg-slate-950 border border-slate-800 hover:border-teal-500/50 text-[10px] font-mono py-2 rounded text-slate-300 hover:text-teal-400 transition cursor-pointer"
            >
              Scan Silver Liquidity
            </button>
            <button 
              onClick={() => triggerQuickAdvice('strategy-builder')}
              className="bg-slate-950 border border-slate-800 hover:border-teal-500/50 text-[10px] font-mono py-2 rounded text-slate-300 hover:text-teal-400 transition cursor-pointer"
            >
              Forex Scalping Guide
            </button>
            <button 
              onClick={() => triggerQuickAdvice('news-impact')}
              className="bg-slate-950 border border-slate-800 hover:border-teal-500/50 text-[10px] font-mono py-2 rounded text-slate-300 hover:text-teal-400 transition cursor-pointer"
            >
              Crypto Risk Matrix
            </button>
          </div>

          {/* Output Arena */}
          <div className="bg-slate-950 text-slate-300 font-mono p-4 rounded border border-slate-800 text-xs min-h-[300px] mt-4 overflow-y-auto leading-relaxed relative">
            {loading && (
              <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center space-y-3 z-10">
                <span className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></span>
                <span className="text-[10px] text-teal-400 uppercase tracking-widest animate-pulse">Consulting Gemini Neural Network...</span>
              </div>
            )}
            
            {errorMsg && (
              <div className="text-rose-500 border border-rose-900/30 bg-rose-500/5 p-3 rounded mb-4 flex items-start space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {intelResult ? (
              <div className="space-y-3 whitespace-pre-wrap">
                {intelResult}
              </div>
            ) : (
              <div className="h-[280px] flex flex-col items-center justify-center text-slate-600 text-center px-4 space-y-2">
                <HelpCircle className="w-8 h-8 text-slate-700" />
                <p className="font-bold">Sandbox Idle</p>
                <p className="text-[10px] max-w-sm">Select an agent on the left, type custom questions, or click a quick trigger to inspect current proprietary trading models.</p>
              </div>
            )}
          </div>
        </div>

        {/* Input box */}
        <form onSubmit={handleAgentInterrogation} className="flex space-x-2 mt-4">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder={`Ask the ${selectedAgent.toUpperCase()} Agent a strategic question...`}
            className="flex-grow bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs text-slate-200 px-4 py-3 rounded-lg focus:outline-none focus:border-teal-500 font-mono transition"
          />
          <button
            type="submit"
            className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-4 rounded-lg flex items-center justify-center cursor-pointer transition font-mono font-bold text-xs"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
