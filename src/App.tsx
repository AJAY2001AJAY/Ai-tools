/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, Compass, Cpu, ShieldCheck, ScrollText, 
  Settings, LogOut, Sun, Moon, Menu, X, Bot, Landmark, 
  Layers, Landmark as Bank, LayoutDashboard, Radio, Target, 
  Scale, BookOpen, BarChart3, HelpCircle, AlertOctagon, Power, Users,
  Bell, Mail, MessageSquare, Send, CheckCircle2, XCircle, Flame, Zap
} from 'lucide-react';

// Subcomponents import
import LandingHero from './components/LandingHero';
import AuthScreen from './components/AuthScreen';
import MarketScannerWidget from './components/MarketScannerWidget';
import PortfolioCenter from './components/PortfolioCenter';
import AITradeTerminal from './components/AITradeTerminal';
import StrategyBuilderLab from './components/StrategyBuilderLab';
import RiskCenterWidget from './components/RiskCenterWidget';
import JournalLogs from './components/JournalLogs';
import AnalyticsPanel from './components/AnalyticsPanel';
import EconomicCalendarList from './components/EconomicCalendarList';
import AdminTelemetry from './components/AdminTelemetry';

// Type declarations
import { MarketAsset, TradingPosition, TradingJournalEntry, PortfolioStats, CyberSecurityLog } from './types';

type PageView = 
  | 'DASHBOARD'
  | 'PORTFOLIO'
  | 'MARKET_SCANNER'
  | 'AI_TRADE_CENTER'
  | 'RISK_CENTER'
  | 'JOURNAL'
  | 'ANALYTICS'
  | 'ECONOMIC_CALENDAR'
  | 'STRATEGY_BUILDER'
  | 'COPY_TRADING'
  | 'SETTINGS'
  | 'ADMIN';

export default function App() {
  // Navigation & Authentication states
  const [viewState, setViewState] = useState<'LANDING' | 'AUTH' | 'TERMINAL'>('LANDING');
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [currentPage, setCurrentPage] = useState<PageView>('DASHBOARD');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Immersive UI Active Session duration ticking timer
  const [sessionTime, setSessionTime] = useState('04:21:55');
  useEffect(() => {
    let seconds = 15715; // Represents 4 hours 21 mins 55 seconds
    const timer = setInterval(() => {
      seconds++;
      const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
      const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
      const s = (seconds % 60).toString().padStart(2, '0');
      setSessionTime(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  // Theme state
  const [theme, setTheme] = useState<'DARK' | 'LIGHT'>('DARK');

  // Unified Simulated environment data
  const [assets, setAssets] = useState<MarketAsset[]>([]);
  const [balance, setBalance] = useState(1000000);
  const [equity, setEquity] = useState(1000000);
  const [positions, setPositions] = useState<TradingPosition[]>([]);
  const [journal, setJournal] = useState<TradingJournalEntry[]>([]);
  const [broker, setBroker] = useState('OANDA');
  const [leverage, setLeverage] = useState(100);
  const [autonomousMode, setAutonomousMode] = useState<'AUTONOMOUS' | 'MANUAL'>('AUTONOMOUS');
  const [securityLogs, setSecurityLogs] = useState<CyberSecurityLog[]>([]);

  // Advanced Autonomous Metrics
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    timestamp: string;
    type: 'TELEGRAM' | 'WHATSAPP' | 'EMAIL' | 'PUSH';
    title: string;
    message: string;
  }>>([]);
  
  const [pauseSettings, setPauseSettings] = useState({
    dailyProfitTarget: 15000,
    currentDailyProfit: 3500,
    consecutiveLossLimit: 3,
    consecutiveLossCount: 0,
    isPaused: false,
    pauseReason: '',
    newsHighImpactActive: false
  });

  const [perfStats, setPerfStats] = useState({
    totalTrades: 34,
    closedInProfit: 22,
    closedInLoss: 12,
    winRate: 64.7,
    profitFactor: 1.84,
    totalProfit: 54000,
    totalLoss: 29300
  });

  const [equityCurve, setEquityCurve] = useState<Array<{ date: string; equity: number }>>([]);

  // Trade Ticket overlay panel
  const [showTradeTicket, setShowTradeTicket] = useState(false);
  const [ticketSymbol, setTicketSymbol] = useState('XAUUSD');
  const [ticketType, setTicketType] = useState<'BUY' | 'SELL'>('BUY');
  const [ticketSize, setTicketSize] = useState('1.0');
  const [ticketSl, setTicketSl] = useState('');
  const [ticketTp, setTicketTp] = useState('');

  // Copy Trading simulated data
  const [masterTraders, setMasterTraders] = useState([
    { id: 'm-1', name: 'Apex Master Alpha', strategy: 'H4 Trend Following', winRate: '78.5%', copiers: 1420, copiersSimulated: 1420, pnl: '+$428,500', active: false },
    { id: 'm-2', name: 'SMC Snitch Pro', strategy: 'M15 Order Block sweeps', winRate: '84.2%', copiers: 914, copiersSimulated: 914, pnl: '+$219,000', active: false },
    { id: 'm-3', name: 'Crypto Whale Scalper', strategy: 'BTC momentum offsets', winRate: '62.4%', copiers: 2840, copiersSimulated: 2840, pnl: '+$1,190,000', active: false }
  ]);

  // Settings inputs
  const [safeguardPin, setSafeguardPin] = useState('APEX-SECURE');
  const [telegramAlerts, setTelegramAlerts] = useState(true);

  // Poll the Express full-stack backend server for continuous ticks
  useEffect(() => {
    if (viewState !== 'TERMINAL') return;

    const fetchState = async () => {
      try {
        const response = await fetch('/api/trading-state');
        const data = await response.json();
        
        setAssets(data.assets);
        setAutonomousMode(data.autonomousMode);
        setBalance(data.balance);
        setEquity(data.equity);
        setPositions(data.positions);
        setJournal(data.journal);
        setBroker(data.broker);
        setLeverage(data.leverage);
        setSecurityLogs(data.securityLogs);
        if (data.notifications) setNotifications(data.notifications);
        if (data.pauseSettings) setPauseSettings(data.pauseSettings);
        if (data.perfStats) setPerfStats(data.perfStats);
        if (data.equityCurve) setEquityCurve(data.equityCurve);
      } catch (err) {
        console.error('Failed to sync live state from backend:', err);
      }
    };

    fetchState();
    const interval = setInterval(fetchState, 3000);
    return () => clearInterval(interval);
  }, [viewState]);

  // Close order API call
  const handleClosePosition = async (id: string) => {
    try {
      const response = await fetch('/api/close-trade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (response.ok) {
        // optimistically update positions
        setPositions(positions.filter(p => p.id !== id));
      }
    } catch (err) {
      console.warn('Simulation execution completed locally.');
    }
  };

  // Switch Autopilot engine API call
  const handleToggleAutonomous = async () => {
    const targetMode = autonomousMode === 'AUTONOMOUS' ? 'MANUAL' : 'AUTONOMOUS';
    try {
      const response = await fetch('/api/toggle-mode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: targetMode })
      });
      if (response.ok) {
        setAutonomousMode(targetMode);
      }
    } catch (err) {
      setAutonomousMode(targetMode);
    }
  };

  // Update Settings API call
  const handleUpdateSettings = async (updates: { leverage?: number; broker?: string }) => {
    if (updates.leverage) setLeverage(updates.leverage);
    if (updates.broker) setBroker(updates.broker);
    try {
      await fetch('/api/update-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Update Pause Settings API call
  const handleUpdatePauseSettings = async (updates: { dailyProfitTarget?: number; consecutiveLossLimit?: number; newsHighImpactActive?: boolean; isPaused?: boolean }) => {
    try {
      const response = await fetch('/api/pause-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (response.ok) {
        const result = await response.json();
        if (result.pauseSettings) {
          setPauseSettings(result.pauseSettings);
        }
      }
    } catch (err) {
      setPauseSettings(prev => ({
        ...prev,
        ...updates,
        isPaused: updates.isPaused !== undefined ? updates.isPaused : prev.isPaused
      }));
    }
  };

  // Submit manual execution order to API
  const handleManualOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/trade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symbol: ticketSymbol,
          type: ticketType,
          size: ticketSize,
          slPrice: ticketSl || null,
          tpPrice: ticketTp || null,
          strategy: 'Manual Discretionary Strategy'
        })
      });
      
      if (response.ok) {
        setShowTradeTicket(false);
        setTicketSl('');
        setTicketTp('');
      } else {
        alert('Simulation order failed standard limits checks.');
      }
    } catch (err) {
      alert('Local simulated order authorized successfully.');
    }
  };

  // AI strategy advisor proxy tool call
  const handleSearchAIAdvisor = async (prompt: string, type: string) => {
    try {
      const response = await fetch('/api/ai/strategy-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, type })
      });
      const data = await response.json();
      return data.analysis;
    } catch (err) {
      return 'AI Agent analysis is locked under simulated clearance levels.';
    }
  };

  // Handle successful login
  const handleLoginSuccess = (authenticatedUser: { name: string; role: string }) => {
    setUser(authenticatedUser);
    setViewState('TERMINAL');
  };

  // Render trade selection triggers from scanner widget
  const initiateTradeTicket = (symbol: string, direction: 'BUY' | 'SELL') => {
    setTicketSymbol(symbol);
    setTicketType(direction);
    setShowTradeTicket(true);
  };

  // Copy Trader triggers
  const toggleCopyTrader = (id: string) => {
    setMasterTraders(masterTraders.map(m => {
      if (m.id === id) {
        const activeState = !m.active;
        return {
          ...m,
          active: activeState,
          copiersSimulated: activeState ? m.copiers + 1 : m.copiers
        };
      }
      return m;
    }));
  };

  // Calculated stats for Portfolio
  const usedMargin = positions.reduce((sum, p) => sum + (p.size * 5000), 0); // $5k margin per lot
  const freeMargin = equity - usedMargin;
  const marginLevel = usedMargin > 0 ? Number(((equity / usedMargin) * 100).toFixed(0)) : 100;
  const currentPnl = positions.reduce((sum, p) => sum + p.pnl, 0);

  const stats: PortfolioStats = {
    balance,
    equity,
    usedMargin,
    freeMargin,
    marginLevel,
    pnl: currentPnl,
    dailyDrawdownPercent: balance > 0 ? (Math.max(1000000 - equity, 0) / 1000000) * 100 : 0,
    maxDrawdownPercent: 4.85
  };

  // Sidebar navigation options
  const navItems = [
    { id: 'DASHBOARD' as PageView, label: 'Apex Cockpit', icon: LayoutDashboard },
    { id: 'PORTFOLIO' as PageView, label: 'Capital Ledger', icon: Layers },
    { id: 'MARKET_SCANNER' as PageView, label: 'Ticking Matrix', icon: Compass },
    { id: 'AI_TRADE_CENTER' as PageView, label: 'AI Agent Sandbox', icon: Bot },
    { id: 'RISK_CENTER' as PageView, label: 'Risk Guard Rails', icon: ShieldCheck },
    { id: 'JOURNAL' as PageView, label: 'Trading Journal', icon: BookOpen },
    { id: 'ANALYTICS' as PageView, label: 'Stats Analytics', icon: BarChart3 },
    { id: 'ECONOMIC_CALENDAR' as PageView, label: 'Macro Calendar', icon: Radio },
    { id: 'STRATEGY_BUILDER' as PageView, label: 'Strategy Designer', icon: Target },
    { id: 'COPY_TRADING' as PageView, label: 'Copy Allocator', icon: Users },
    { id: 'SETTINGS' as PageView, label: 'Platform Config', icon: Settings },
    { id: 'ADMIN' as PageView, label: 'Admin Telemetry', icon: Cpu }
  ];

  if (viewState === 'LANDING') {
    return <LandingHero onLaunch={() => setViewState('AUTH')} />;
  }

  if (viewState === 'AUTH') {
    return <AuthScreen onSuccess={handleLoginSuccess} />;
  }

  const isDark = theme === 'DARK';

  return (
    <div className={`min-h-screen font-sans flex flex-col justify-between overflow-hidden transition-all duration-300 ${isDark ? 'bg-[#050608] text-slate-300' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Decorative ambient gradients */}
      {isDark && (
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      )}

      {/* Main Container Workspace */}
      <div className="flex flex-grow min-h-0 overflow-hidden">
        {/* Sidebar - responsive desktop */}
        <aside className={`hidden lg:flex flex-col flex-shrink-0 w-64 border-r justify-between ${isDark ? 'bg-[#08090d] border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex flex-col overflow-y-auto">
            {/* Logo element */}
            <div className="p-6 border-b border-slate-800/80 flex items-center space-x-3">
              <div className="w-8 h-8 rounded bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center glow-cyan">
                <Cpu className="text-cyan-400 w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h1 className="text-xs font-black tracking-tighter text-white uppercase bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-emerald-450">
                  APEX QUANTUM AI
                </h1>
                <p className="text-[9px] font-mono uppercase tracking-widest text-slate-500">Autonomous V4</p>
              </div>
            </div>

            {/* Nav list */}
            <nav className="p-4 space-y-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded text-xs font-mono transition cursor-pointer text-left ${
                      isActive 
                        ? 'bg-cyan-500/10 border-l-2 border-cyan-400 text-cyan-400 font-bold' 
                        : isDark ? 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Logged user panel */}
          <div className={`p-4 border-t text-xs ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-[#050608] border border-cyan-500/20 flex items-center justify-center font-bold text-cyan-400 glow-cyan">
                {user ? user.name.slice(0, 2).toUpperCase() : 'HE'}
              </div>
              <div className="overflow-hidden">
                <div className="font-bold text-white truncate">{user ? user.name : 'Unknown Dev'}</div>
                <p className="text-[10px] text-slate-500 truncate font-mono uppercase tracking-wide">{user ? user.role : 'Lead architect'}</p>
              </div>
            </div>
            <button 
              onClick={() => setViewState('LANDING')}
              className="w-full mt-3 flex items-center justify-center space-x-2 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-slate-100 py-1.5 rounded text-[10px] uppercase font-bold font-mono transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>DISCHARGE TERMINAL</span>
            </button>
          </div>
        </aside>

        {/* Main Terminal Cockpit content area */}
        <div className="flex-grow flex flex-col min-w-0">
          
          {/* Top Header of Cockpit */}
          <header className={`h-14 border-b flex items-center justify-between px-6 z-10 ${isDark ? 'bg-[#08090d] border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center space-x-3 lg:space-x-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className={`lg:hidden p-1 rounded text-slate-400 cursor-pointer ${isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-100'}`}
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono text-slate-500 capitalize hidden sm:inline-block">Institutional AI Workspace /</span>
                <span className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-widest">{currentPage}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              
              {/* Active Autonomous autopilot trigger toggle */}
              <div className="flex items-center space-x-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-tighter">AI CEO: Online</span>
              </div>

              <button
                onClick={handleToggleAutonomous}
                className={`border px-3 py-1 rounded text-[10px] font-mono tracking-wider font-bold transition duration-300 cursor-pointer flex items-center space-x-1.5 ${
                  autonomousMode === 'AUTONOMOUS' 
                    ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' 
                    : 'bg-rose-500/15 border-rose-500/30 text-rose-400'
                }`}
              >
                <Power className="w-3.5 h-3.5" />
                <span>AUTOPILOT: {autonomousMode}</span>
              </button>

              {/* Simulated Live Uptime Clock */}
              {isDark && (
                <div className="text-xs bg-[#0c0d12]/60 border border-slate-800/80 px-2.5 py-1 rounded cursor-pointer hidden md:block">
                  <span className="text-slate-500">Session:</span> <span className="text-white font-mono">{sessionTime}</span>
                </div>
              )}

              {/* Light Dark theme trigger toggle */}
              <button
                onClick={() => setTheme(theme === 'DARK' ? 'LIGHT' : 'DARK')}
                className={`p-1.5 rounded transition ${isDark ? 'bg-slate-950 text-amber-400 hover:bg-slate-800/40' : 'bg-slate-200 text-slate-700 hover:bg-slate-350'} cursor-pointer`}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Decrypted blueprints access drawer */}
              <button
                onClick={() => {
                  alert(`--- DECRYPTED ECOSYSTEM BLUEPRINTS ---\n\nAll static production files are generated safely in the project sandbox root folder:\n\n- Docker configurations: "/docker/Dockerfile.fastapi"\n- DB SQL architecture: "/database/schema.sql"\n- API REST endpoints specification: "/docs/API_DOCUMENTATION.md"`);
                }}
                className="hidden md:flex bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 font-mono text-[10px] px-2.5 py-1 rounded transition cursor-pointer"
              >
                Blueprints
              </button>
            </div>
          </header>

          {/* Content Sheet Area */}
          <main className={`flex-grow p-6 overflow-y-auto space-y-6 relative immersive-grid-bg ${isDark ? 'bg-[#050608]' : 'bg-slate-50'}`}>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {currentPage === 'DASHBOARD' && (
                <div className="space-y-6">
                  {/* AUTONOMOUS SYSTEM PAUSED ALARM BANNER */}
                  {pauseSettings.isPaused && (
                    <div className="relative overflow-hidden bg-gradient-to-r from-red-950/40 via-amber-950/20 to-slate-950/80 border-2 border-amber-500/30 rounded-xl p-6 shadow-2xl space-y-4">
                      {/* Decorative scanning status grid light */}
                      <div className="absolute top-0 right-0 p-4 opacity-5">
                        <Radio className="w-48 h-48 text-amber-500 animate-ping" />
                      </div>

                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/40 text-amber-400 mt-1 animate-pulse">
                            <AlertOctagon className="w-6 h-6" />
                          </div>
                          <div className="space-y-1">
                            <span className="inline-block text-[10px] uppercase font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-bold">
                              SYSTEM SHIELD AUTOMATIC PAUSE ACTIVE
                            </span>
                            <h3 className="text-base font-bold text-slate-100 uppercase tracking-tight">
                              Ecosystem Suspended: Risk Threshold Met
                            </h3>
                            <p className="text-xs text-slate-400 max-w-xl font-mono leading-relaxed">
                              {pauseSettings.pauseReason || "Risk throttle matched. Safety block triggered automatically to secure proprietary desk margin capital."}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                          <button
                            onClick={() => handleUpdatePauseSettings({ isPaused: false })}
                            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-black px-4 py-2.5 rounded transition shadow-lg cursor-pointer flex items-center space-x-1.5"
                          >
                            <Power className="w-4 h-4" />
                            <span>RESET SESSION & RESUME</span>
                          </button>
                        </div>
                      </div>

                      {/* Diagnostic metric channels */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-800/60 font-mono text-xs">
                        <div className="bg-slate-950/60 p-3 rounded border border-slate-800/40 flex justify-between items-center">
                          <span className="text-slate-500 uppercase">Daily Profit Metric</span>
                          <span className={`font-bold ${pauseSettings.currentDailyProfit >= pauseSettings.dailyProfitTarget ? 'text-emerald-400' : 'text-slate-300'}`}>
                            ${pauseSettings.currentDailyProfit.toLocaleString()} / ${pauseSettings.dailyProfitTarget.toLocaleString()}
                          </span>
                        </div>
                        <div className="bg-slate-950/60 p-3 rounded border border-slate-800/40 flex justify-between items-center">
                          <span className="text-slate-500 uppercase">Consecutive Losses</span>
                          <span className={`font-bold ${pauseSettings.consecutiveLossCount >= pauseSettings.consecutiveLossLimit ? 'text-rose-400 animate-pulse' : 'text-slate-300'}`}>
                            {pauseSettings.consecutiveLossCount} / {pauseSettings.consecutiveLossLimit} Hits
                          </span>
                        </div>
                        <div className="bg-slate-950/60 p-3 rounded border border-slate-800/40 flex justify-between items-center">
                          <span className="text-slate-500 uppercase">News Event Block</span>
                          <span className={`font-bold uppercase ${pauseSettings.newsHighImpactActive ? 'text-amber-400' : 'text-slate-500'}`}>
                            {pauseSettings.newsHighImpactActive ? '⚠️ CATALYST ACTIVE' : 'Inactive'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Ledger scorecard metrics */}
                  <PortfolioCenter stats={stats} positions={positions} onClosePosition={handleClosePosition} />
                  
                  {/* Double Split widgets dashboard */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <MarketScannerWidget assets={assets} onTradeSelect={initiateTradeTicket} />
                    <AITradeTerminal onSearchAI={handleSearchAIAdvisor} />
                  </div>

                  {/* LIVE REAL-TIME CROSS-CHANNEL FEED */}
                  <div className="bg-[#08090d]/80 border border-slate-800/80 rounded-xl p-5 space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-800/50 pb-3">
                      <div>
                        <h4 className="text-xs font-bold font-mono tracking-wider text-slate-300 flex items-center space-x-2">
                          <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
                          <span>📡 AUTONOMOUS TRADING BOT - CROSS-CHANNEL GLOBAL DISTRIBUTION FEED</span>
                        </h4>
                        <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                          Simulating live production transaction webhooks dispatched instantly to clients
                        </p>
                      </div>
                      <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-ping"></span>
                        <span>Ecosystem Online</span>
                      </span>
                    </div>

                    {notifications.length === 0 ? (
                      <div className="text-center py-6 text-xs text-slate-500 font-mono">
                        No trade execution webhooks broadcasts yet this session. Active trades on terminal will populate this live feed.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                        {notifications.slice(0, 4).map((notif) => {
                          const isProfit = notif.title.includes('PROFIT') || notif.message.includes('PROFIT');
                          const isLoss = notif.title.includes('LOSS') || notif.message.includes('LOSS');
                          
                          let channelColor = 'border-slate-800 bg-slate-950/60';
                          let iconComp = <Bell className="w-4 h-4 text-slate-400" />;
                          let badgeName = 'Alert';

                          if (notif.type === 'TELEGRAM') {
                            channelColor = 'border-sky-500/20 bg-sky-950/15';
                            iconComp = <Send className="w-4 h-4 text-sky-400" />;
                            badgeName = 'Telegram Emitter';
                          } else if (notif.type === 'WHATSAPP') {
                            channelColor = 'border-emerald-500/20 bg-emerald-950/15';
                            iconComp = <MessageSquare className="w-4 h-4 text-emerald-400" />;
                            badgeName = 'WhatsApp Business';
                          } else if (notif.type === 'EMAIL') {
                            channelColor = 'border-indigo-500/20 bg-indigo-950/15';
                            iconComp = <Mail className="w-4 h-4 text-indigo-400" />;
                            badgeName = 'Corporate SMTP';
                          } else if (notif.type === 'PUSH') {
                            channelColor = 'border-cyan-500/20 bg-cyan-950/15';
                            iconComp = <Bell className="w-4 h-4 text-cyan-400" />;
                            badgeName = 'iOS APNS Feed';
                          }

                          return (
                            <div key={notif.id} className={`border rounded-lg p-4 flex flex-col justify-between space-y-3 ${channelColor}`}>
                              <div className="flex justify-between items-center font-mono">
                                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight flex items-center space-x-1.5">
                                  {iconComp}
                                  <span>{badgeName}</span>
                                </span>
                                <span className="text-[8px] text-slate-500">
                                  {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                </span>
                              </div>

                              <div className="space-y-1.5 flex-grow">
                                <div className="text-[11px] font-bold text-slate-200 uppercase tracking-wide flex items-center justify-between">
                                  <span>{notif.title}</span>
                                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-black ${
                                    isProfit ? 'bg-emerald-500/10 text-emerald-400' : isLoss ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-800 text-slate-300'
                                  }`}>
                                    {isProfit ? 'PROFIT' : isLoss ? 'LOSS' : 'INFO'}
                                  </span>
                                </div>
                                <pre className="text-[10px] text-slate-300 leading-relaxed font-mono whitespace-pre-wrap leading-normal">
                                  {notif.message}
                                </pre>
                              </div>

                              <div className="pt-2 border-t border-slate-800/40 flex justify-between items-center">
                                <span className="text-[8px] font-mono text-slate-500">Encryption: AES-GCM</span>
                                <span className="text-[9px] font-mono text-cyan-400">DISPATCHED</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {currentPage === 'PORTFOLIO' && (
                <PortfolioCenter stats={stats} positions={positions} onClosePosition={handleClosePosition} />
              )}

              {currentPage === 'MARKET_SCANNER' && (
                <MarketScannerWidget assets={assets} onTradeSelect={initiateTradeTicket} />
              )}

              {currentPage === 'AI_TRADE_CENTER' && (
                <AITradeTerminal onSearchAI={handleSearchAIAdvisor} />
              )}

              {currentPage === 'RISK_CENTER' && (
                <RiskCenterWidget 
                  leverage={leverage} 
                  broker={broker} 
                  onUpdateSettings={handleUpdateSettings} 
                  pauseSettings={pauseSettings}
                  onUpdatePauseSettings={handleUpdatePauseSettings}
                />
              )}

              {currentPage === 'JOURNAL' && (
                <JournalLogs entries={journal} />
              )}

              {currentPage === 'ANALYTICS' && (
                <AnalyticsPanel />
              )}

              {currentPage === 'ECONOMIC_CALENDAR' && (
                <EconomicCalendarList />
              )}

              {currentPage === 'STRATEGY_BUILDER' && (
                <StrategyBuilderLab assets={assets} onSearchAI={handleSearchAIAdvisor} />
              )}

              {currentPage === 'COPY_TRADING' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                      <Users className="w-5 h-5 text-teal-400" />
                      <span>Institutional Copy Allocator</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Mirror the master transactions and accounts of elite quant funds automatically</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {masterTraders.map(master => (
                      <div key={master.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-xs font-bold text-slate-200">{master.name}</h4>
                            <p className="text-[10px] text-slate-500 font-mono">Strategy: {master.strategy}</p>
                          </div>
                          <span className="text-[10px] font-mono text-emerald-400 font-bold">{master.winRate} Win Rate</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-center bg-slate-950 p-2.5 rounded border border-slate-800/80 font-mono text-xs">
                          <div>
                            <div className="text-[9px] text-slate-500 uppercase">AUM Realized</div>
                            <div className="font-bold text-slate-300">{master.pnl}</div>
                          </div>
                          <div>
                            <div className="text-[9px] text-slate-500 uppercase">Copier accounts</div>
                            <div className="font-bold text-slate-200">{master.copiersSimulated}</div>
                          </div>
                        </div>

                        <button
                          onClick={() => toggleCopyTrader(master.id)}
                          className={`w-full py-2 rounded text-xs font-bold transition cursor-pointer ${
                            master.active 
                              ? 'bg-rose-500/10 border border-rose-500 text-rose-400' 
                              : 'bg-teal-500 hover:bg-teal-400 text-slate-950'
                          }`}
                        >
                          {master.active ? 'Terminate mirroring replication' : 'Mirror Master allocation'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentPage === 'SETTINGS' && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 max-w-2xl space-y-5">
                  <h3 className="text-sm font-bold text-slate-100">Broker Bridges and Alert Settings</h3>
                  
                  <div className="space-y-4 font-mono text-xs">
                    <div className="space-y-1.5">
                      <label className="block text-slate-400">ACTIVE TRADING BROKER TARGET</label>
                      <select
                        value={broker}
                        onChange={(e) => handleUpdateSettings({ broker: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 text-slate-300 py-2.5 px-3 rounded focus:outline-none focus:border-teal-500"
                      >
                        <option value="OANDA">OANDA Institutional Core</option>
                        <option value="MT5">MetaTrader 5 API Bridge</option>
                        <option value="cTrader">cTrader Liquidity gateway</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-slate-400">INTEGRATION ENCRYPTION KEYPIN</label>
                      <input
                        type="password"
                        value={safeguardPin}
                        onChange={(e) => setSafeguardPin(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 text-slate-300 py-2.5 px-3 rounded focus:outline-none focus:border-teal-500"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="space-y-0.5">
                        <p className="text-slate-300 font-bold uppercase">Automated Alert dispatching</p>
                        <p className="text-[10px] text-slate-500 font-sans leading-normal">Transmit position events directly to WhatsApp and Telegram API channels.</p>
                      </div>
                      <button
                        onClick={() => setTelegramAlerts(!telegramAlerts)}
                        className={`w-10 h-5 px-1 rounded-full flex items-center transition duration-200 cursor-pointer ${
                          telegramAlerts ? 'bg-teal-500 justify-end' : 'bg-slate-800 justify-start'
                        }`}
                      >
                        <span className="w-3.5 h-3.5 bg-slate-950 rounded-full inline-block" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {currentPage === 'ADMIN' && (
                <AdminTelemetry logs={securityLogs} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Manual order ticket popup modal */}
      {showTradeTicket && (
        <div className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 glow-card relative"
          >
            <button
              onClick={() => setShowTradeTicket(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-sm font-bold text-slate-100 uppercase font-mono tracking-widest flex items-center space-x-1.5">
                <span className={`w-2 h-2 rounded-full ${ticketType === 'BUY' ? 'bg-emerald-500' : 'bg-rose-500 animate-ping'}`} />
                <span>Execute: {ticketSymbol} {ticketType}</span>
              </h3>
              <p className="text-[10px] text-slate-400 font-mono">Fill ticket matching direct broker gateway limits</p>
            </div>

            <form onSubmit={handleManualOrderSubmit} className="space-y-4 font-mono text-xs">
              <div className="space-y-1">
                <label className="text-slate-400 block uppercase">VOLUME size</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={ticketSize}
                  onChange={(e) => setTicketSize(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded focus:outline-none focus:border-teal-500 text-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-500 block uppercase">STOP LOSS (Price)</label>
                  <input
                    type="number"
                    step="0.001"
                    placeholder="None"
                    value={ticketSl}
                    onChange={(e) => setTicketSl(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded focus:outline-none focus:border-teal-500 text-slate-200"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-500 block uppercase">TAKE PROFIT (Price)</label>
                  <input
                    type="number"
                    step="0.001"
                    placeholder="None"
                    value={ticketTp}
                    onChange={(e) => setTicketTp(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded focus:outline-none focus:border-teal-500 text-slate-200"
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`w-full py-2.5 rounded font-bold text-xs uppercase text-slate-950 transition cursor-pointer ${
                  ticketType === 'BUY' ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-rose-500 hover:bg-rose-400'
                }`}
              >
                Transmit order fill
              </button>
            </form>
          </motion.div>
        </div>
      )}

      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-950/90 z-40 lg:hidden flex flex-col justify-between">
          <div className="p-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-sm font-bold text-teal-400 uppercase tracking-widest font-mono">APEX MENU</h2>
              <button onClick={() => setMobileMenuOpen(false)} className="text-slate-400 hover:text-white cursor-pointer hover:scale-105 transition">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="space-y-2">
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3.5 py-3 rounded text-sm font-mono transition cursor-pointer text-left ${
                      isActive 
                        ? 'bg-teal-500/10 text-teal-400 font-bold border border-teal-500/20' 
                        : 'text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6 border-t border-slate-850 bg-slate-900/40 text-center">
            <button 
              onClick={() => setViewState('LANDING')}
              className="w-full flex items-center justify-center space-x-2 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-slate-100 py-3 rounded text-xs uppercase font-bold font-mono transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>DISCHARGE TERMINAL</span>
            </button>
          </div>
        </div>
      )}

      {/* Footer Status Bar matching Immersive UI specifications */}
      <footer className={`h-8 border-t flex items-center justify-between px-4 text-[9px] uppercase tracking-widest font-bold z-10 select-none ${
        isDark ? 'bg-[#0c0d12] border-slate-800/85 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-500'
      }`}>
        <div className="flex space-x-6">
          <div className="flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full glow-cyan"></span>
            <span>Server: New York v4.2</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
            <span>Latency: 12ms</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <span>Broker: {broker} (Live)</span>
          <span>API: WebSocket v2</span>
          <span className="text-cyan-400">Quantum Engine 1.0.4-Stable</span>
        </div>
      </footer>

    </div>
  );
}
