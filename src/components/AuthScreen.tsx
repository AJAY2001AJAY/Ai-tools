/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, User, KeyRound, CheckCircle2, ShieldAlert } from 'lucide-react';

interface AuthScreenProps {
  onSuccess: (user: { name: string; role: string }) => void;
}

export default function AuthScreen({ onSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('ajayvanzara2001@gmail.com');
  const [password, setPassword] = useState('********');
  const [role, setRole] = useState('Senior Quant Developer');
  const [show2FA, setShow2FA] = useState(false);
  const [code2FA, setCode2FA] = useState('');
  const [error2FA, setError2FA] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Proceed to mock 2FA verification step
    setShow2FA(true);
  };

  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (code2FA === '2FA-APEX' || code2FA === '2fa' || code2FA.length >= 4) {
      onSuccess({
        name: username.split('@')[0],
        role: isLogin ? role : 'Lead Algorithmic Engineer'
      });
    } else {
      setError2FA('Invalid security token structure. Try standard "2FA" or any 4 digit code.');
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050608] flex items-center justify-center p-6 text-slate-300 overflow-hidden">
      {/* Grid Overlay */}
      <div className="absolute inset-0 immersive-grid-bg opacity-25 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md bg-[#08090d]/95 border border-slate-800 rounded-xl p-8 glow-card overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-cyan-650" />
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-3 text-cyan-400 glow-cyan">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black font-sans text-white tracking-tight">Apex Authenticator</h2>
          <p className="text-xs text-slate-400 font-mono text-center mt-1">Multi-Factor Gateway • Secure Access Control</p>
        </div>

        {!show2FA ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">EMAIL / IDENTITY</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#050608] border border-slate-800 rounded px-3 py-2 pl-10 text-sm focus:outline-none focus:border-cyan-500 transition font-mono text-white"
                  placeholder="name@firm.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">CRYPTOGRAPHIC PASSWORD</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#050608] border border-slate-800 rounded px-3 py-2 pl-10 text-sm focus:outline-none focus:border-cyan-500 transition font-mono text-white"
                  placeholder="Cipher password"
                />
              </div>
            </div>

            {isLogin && (
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">COCKPIT ACCESS ROLE</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-[#050608] border border-slate-800 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-400 transition font-mono text-slate-300"
                >
                  <option value="Senior Quant Developer">Senior Quant Developer</option>
                  <option value="Hedge Fund Architect">Hedge Fund Architect</option>
                  <option value="AI Safety Controller">AI Safety Controller</option>
                  <option value="Lead Portfolio VP">Lead Portfolio VP</option>
                </select>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-2.5 rounded transition cursor-pointer font-sans shadow-[0_0_15px_rgba(6,182,212,0.35)]"
            >
              {isLogin ? 'Request Access Clearance' : 'Register Secure Account'}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-xs text-cyan-400 hover:underline hover:text-cyan-300 transition"
              >
                {isLogin ? "Need a new security ledger? Register here" : "Return to security verification"}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerify2FA} className="space-y-5">
            <div className="bg-[#050608] p-4 rounded border border-slate-800 mb-4 flex space-x-3 items-center">
              <KeyRound className="text-cyan-400 w-8 h-8 flex-shrink-0 animate-bounce glow-cyan" />
              <div className="text-xs">
                <p className="font-bold text-white">2-Factor Authorized Check</p>
                <p className="text-slate-400 mt-0.5">We sent a credentials request to your security terminal. Enter "2FA" to pass simulation clearance.</p>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">ENTER SECURITY CODE</label>
              <input
                type="text"
                required
                value={code2FA}
                onChange={(e) => {
                  setCode2FA(e.target.value);
                  setError2FA('');
                }}
                className="w-full bg-[#050608] border border-slate-800 rounded text-center py-2 text-base tracking-widest text-cyan-300 focus:outline-none focus:border-cyan-500 transition font-mono"
                placeholder="XXXX-XXXX"
              />
              {error2FA && (
                <div className="text-rose-500 text-xs mt-2 flex items-center space-x-1 font-mono">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{error2FA}</span>
                </div>
              )}
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                type="button"
                onClick={() => setShow2FA(false)}
                className="w-1/3 bg-[#050608] border border-slate-800 hover:bg-slate-800 text-slate-300 py-2.5 rounded text-sm transition"
              >
                Back
              </button>
              <button
                type="submit"
                className="w-2/3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-extrabold py-2.5 rounded text-sm transition cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.35)]"
              >
                Grant Security Token
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
