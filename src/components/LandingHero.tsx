/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, ShieldCheck, Cpu, Zap, ArrowRight, BarChart3, Database } from 'lucide-react';

interface LandingHeroProps {
  onLaunch: () => void;
}

export default function LandingHero({ onLaunch }: LandingHeroProps) {
  return (
    <div className="relative min-h-screen bg-[#050608] text-slate-300 overflow-hidden flex flex-col justify-between">
      {/* Dynamic Grid Background Overlay */}
      <div className="absolute inset-0 immersive-grid-bg opacity-25 pointer-events-none" />

      {/* Header Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-slate-800/80 bg-[#08090d]/60 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/15 border border-cyan-500 flex items-center justify-center glow-cyan">
            <Cpu className="text-cyan-400 w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-white font-sans">
              APEX QUANTUM AI
            </h1>
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Autonomous Ecosystem</p>
          </div>
        </div>
        <div className="flex items-center space-x-6 text-sm font-mono">
          <span className="text-cyan-400 flex items-center space-x-1.5 bg-cyan-400/5 px-2.5 py-1 rounded border border-cyan-500/20 glow-cyan">
            <span className="w-2 h-2 rounded-full bg-cyan-450 animate-ping inline-block mr-1"></span>
            SYS: STABLE
          </span>
          <button 
            onClick={onLaunch}
            className="hidden md:flex bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-1.5 rounded font-mono text-xs font-bold transition cursor-pointer hover:scale-105"
          >
            Launch Cockpit
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-6 py-12">
        <div className="max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-slate-800 rounded-full px-4 py-1.5 text-xs font-mono text-cyan-400">
              <Zap className="w-3.5 h-3.5" />
              <span>Institutional Level • Autonomous Trading Engine Online</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight font-sans leading-none">
              Autonomous AI <br className="hidden md:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400">
                Trading Intelligence
              </span>
            </h2>
            
            <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-450 font-sans leading-relaxed">
              Apex Quantum AI coordinates a secure, proprietary multi-agent framework execution designed for global assets. Experience automatic market scanning, reinforcement learning strategies, and robust cloud risk management.
            </p>
          </motion.div>

          {/* Quick Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-left"
          >
            {[
              { icon: TrendingUp, label: 'Win Rate Target', val: '68.4%', style: 'text-emerald-400 border-emerald-500/10' },
              { icon: ShieldCheck, label: 'Capital Safeguard', val: '100%', style: 'text-cyan-400 border-cyan-500/10' },
              { icon: Cpu, label: 'AI CEO Agents', val: '10 Nodes', style: 'text-cyan-400 border-cyan-500/10' },
              { icon: Database, label: 'Latency Bridge', val: '14ms', style: 'text-amber-500 border-amber-500/10' },
            ].map((stat, idx) => (
              <div key={idx} className={`bg-[#08090d]/80 p-4 rounded-lg border border-slate-800 w-full`}>
                <div className="flex items-center space-x-2 mb-1">
                  <stat.icon className={`w-4 h-4 ${stat.style.includes('cyan') ? 'text-cyan-400' : stat.style.includes('emerald') ? 'text-emerald-450' : 'text-amber-400'}`} />
                  <span className="text-[10px] text-slate-450 font-mono uppercase tracking-wider">{stat.label}</span>
                </div>
                <div className="text-lg font-bold font-mono text-white">{stat.val}</div>
              </div>
            ))}
          </motion.div>

          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={onLaunch}
              className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-900 font-bold px-8 py-4 rounded-lg transition duration-200 flex items-center justify-center space-x-3 cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-102"
            >
              <span>Access Quantum Terminal</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#docs"
              onClick={(e) => {
                e.preventDefault();
                onLaunch();
              }}
              className="w-full sm:w-auto text-slate-300 bg-[#08090d] border border-slate-800 hover:bg-slate-800 transition px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 cursor-pointer"
            >
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <span>Examine Architecture</span>
            </a>
          </motion.div>
        </div>
      </main>

      {/* Footer footer */}
      <footer className="relative z-10 text-center py-6 border-t border-slate-800 bg-[#050608]">
        <p className="text-[11px] text-slate-500 font-mono">
          © 2026 APEX QUANTUM AI ECOSYSTEM • HIGH-VOLATILITY INSTITUTIONAL TESTING SUITE • INTERNAL USE ONLY
        </p>
      </footer>
    </div>
  );
}
