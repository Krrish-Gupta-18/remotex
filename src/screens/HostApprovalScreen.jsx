import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  UserCheck, 
  CheckCircle2, 
  XCircle, 
  Globe, 
  Monitor, 
  Clock, 
  Lock, 
  Eye, 
  MousePointer, 
  Keyboard, 
  Clipboard, 
  FolderSync,
  AlertTriangle
} from 'lucide-react';

export default function HostApprovalScreen({ setCurrentScreen }) {
  const [timeLeft, setTimeLeft] = useState(30);
  const [decision, setDecision] = useState(null); // 'allowed' | 'denied' | null

  useEffect(() => {
    if (decision) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setDecision('denied');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [decision]);

  const handleAllow = () => {
    setDecision('allowed');
    setTimeout(() => {
      setCurrentScreen('remote-viewer');
    }, 1200);
  };

  const handleDeny = () => {
    setDecision('denied');
    setTimeout(() => {
      setCurrentScreen('dashboard');
    }, 1200);
  };

  return (
    <div className="min-h-[calc(100vh-57px)] bg-[#09090b] flex flex-col justify-center items-center px-4 py-8">
      <div className="w-full max-w-xl space-y-6">
        {/* Host Agent Notification Card */}
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-700/80 shadow-2xl space-y-6 relative overflow-hidden">
          {/* Header Warning Strip */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/40 text-amber-400 flex items-center justify-center">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-100 tracking-tight flex items-center gap-2">
                  Incoming Connection Request
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                </h2>
                <p className="text-xs text-slate-400">Host Workstation: <span className="font-mono-tech text-slate-200">dev-workstation-01</span></p>
              </div>
            </div>

            {/* Timeout countdown */}
            <div className="text-right font-mono-tech">
              <span className="text-[10px] text-slate-500 block">AUTO-DENY IN</span>
              <span className={`text-sm font-bold ${timeLeft < 10 ? 'text-rose-400 animate-pulse' : 'text-amber-400'}`}>
                {timeLeft}s
              </span>
            </div>
          </div>

          {/* Decision Status Banner */}
          {decision && (
            <div className={`p-4 rounded-xl text-center text-xs font-semibold space-y-1 transition-all ${
              decision === 'allowed' 
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50' 
                : 'bg-rose-500/20 text-rose-300 border border-rose-500/50'
            }`}>
              <div className="flex items-center justify-center gap-2">
                {decision === 'allowed' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <XCircle className="w-5 h-5 text-rose-400" />}
                <span className="text-sm">
                  {decision === 'allowed' ? 'Access Granted! Launching WebRTC Stream...' : 'Connection Request Denied'}
                </span>
              </div>
            </div>
          )}

          {/* Requester Identity Details Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono-tech">
              Requester Credentials & Telemetry
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 font-mono-tech block">IDENTITY</span>
                <span className="font-semibold text-slate-200">alex.dev@organization.com</span>
                <span className="text-[10px] text-emerald-400 block font-mono-tech">Verified via SAML SSO</span>
              </div>

              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 font-mono-tech block">IP & NETWORK LOCATION</span>
                <span className="font-mono-tech text-slate-200">198.51.100.42</span>
                <span className="text-[10px] text-slate-400 block">San Francisco, US (AS15169)</span>
              </div>

              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 space-y-1 sm:col-span-2">
                <span className="text-[10px] text-zinc-500 font-mono-tech block">CLIENT BROWSER & OS</span>
                <span className="font-mono-tech text-slate-200">Chrome 128.0 (macOS Sonoma 14.5)</span>
              </div>
            </div>
          </div>

          {/* Requested Permissions Matrix */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono-tech">
              Requested Ephemeral Permissions
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex items-center gap-1.5 text-slate-200">
                <Eye className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>View Screen</span>
              </div>
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex items-center gap-1.5 text-slate-200">
                <MousePointer className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Mouse</span>
              </div>
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex items-center gap-1.5 text-slate-200">
                <Keyboard className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Keyboard</span>
              </div>
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex items-center gap-1.5 text-slate-200">
                <Clipboard className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Clipboard</span>
              </div>
            </div>
          </div>

          {/* Explicit Approval Actions */}
          <div className="pt-3 border-t border-zinc-800 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAllow}
              disabled={!!decision}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-medium text-xs py-3 rounded-xl transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Allow Access</span>
            </button>

            <button
              onClick={handleDeny}
              disabled={!!decision}
              className="flex-1 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-medium text-xs py-3 rounded-xl transition-all shadow-lg shadow-rose-600/20 flex items-center justify-center gap-2"
            >
              <XCircle className="w-4 h-4" />
              <span>Deny Request</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
