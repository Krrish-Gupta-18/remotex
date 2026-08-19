import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Copy, 
  Check, 
  Lock, 
  Key, 
  Clock, 
  AlertTriangle, 
  Shield, 
  Play, 
  Eye, 
  MousePointer, 
  Keyboard, 
  Clipboard, 
  FolderSync,
  XCircle,
  ExternalLink
} from 'lucide-react';

export default function SessionCreatedScreen({ createdSessionData, setCurrentScreen }) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(3600); // 1 hour timer

  const session = createdSessionData || {
    id: 'sess_9f83a21b-dev-workstation',
    device: { name: 'dev-workstation-01', os: 'Ubuntu 24.04 LTS', ip: '192.168.1.104' },
    expiration: '1h',
    accessMode: 'approval',
    permissions: { viewScreen: true, controlMouse: true, controlKeyboard: true, clipboard: true, fileTransfer: false },
    password: 'rx-pass-9821'
  };

  const sessionUrl = `https://remotex.io/s/${session.id}`;

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'link') {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } else {
      setCopiedPass(true);
      setTimeout(() => setCopiedPass(false), 2000);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Large Success Banner Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-b from-zinc-900 via-zinc-900/90 to-zinc-950 border border-zinc-800 text-center space-y-3 shadow-2xl">
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <h1 className="text-2xl font-bold text-slate-100 tracking-tight">
          Remote Session Created Successfully
        </h1>
        <p className="text-xs text-slate-400 max-w-lg mx-auto">
          Share this encrypted session link with authorized viewers. The WebRTC connection token will expire automatically.
        </p>

        {/* Expiration Clock Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-950 border border-zinc-800 text-xs font-mono-tech text-slate-300">
          <Clock className="w-3.5 h-3.5 text-blue-400" />
          <span>Session Expires In:</span>
          <span className="text-blue-400 font-semibold">{formatTime(secondsLeft)}</span>
        </div>
      </div>

      {/* Main Credentials & Copy Link Card */}
      <div className="p-6 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-5 shadow-xl">
        {/* Secure Session Link */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex justify-between">
            <span>Secure Session URL</span>
            <span className="text-[10px] text-emerald-400 font-mono-tech">256-bit Encrypted Token</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={sessionUrl}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-xs text-slate-200 font-mono-tech focus:outline-none"
            />
            <button
              onClick={() => copyToClipboard(sessionUrl, 'link')}
              className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
            >
              {copiedLink ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        {/* Session Password (If Enabled) */}
        {session.accessMode === 'password' && (
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex justify-between">
              <span>Session Access Password</span>
              <span className="text-[10px] text-amber-400 font-mono-tech">Required for viewer connection</span>
            </label>
            <div className="flex gap-2">
              <input
                type={showPassword ? 'text' : 'password'}
                readOnly
                value={session.password || 'rx-pass-9821'}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-xs text-slate-200 font-mono-tech focus:outline-none"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="bg-zinc-800 hover:bg-zinc-700 text-slate-300 text-xs px-3 py-2 rounded-lg transition-colors"
              >
                {showPassword ? 'Hide' : 'Reveal'}
              </button>
              <button
                onClick={() => copyToClipboard(session.password || 'rx-pass-9821', 'pass')}
                className="bg-zinc-800 hover:bg-zinc-700 text-slate-300 text-xs px-3 py-2 rounded-lg transition-colors flex items-center gap-1"
              >
                {copiedPass ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}

        {/* Warning Box */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3 text-xs text-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-semibold text-amber-300">Security Access Notice</span>
            <p className="text-[11px] text-amber-200/90 leading-relaxed">
              Anyone with valid session credentials can connect according to this session's access policy ({session.accessMode.toUpperCase()}). You can revoke access at any time from the dashboard.
            </p>
          </div>
        </div>

        {/* Policy & Permissions Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
          <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800 space-y-2">
            <span className="text-[10px] uppercase font-mono-tech text-slate-400 font-semibold block">
              Enforced Access Mode
            </span>
            <span className="text-slate-100 font-semibold flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" />
              {session.accessMode === 'approval' ? 'Approval Required by Host' : session.accessMode === 'password' ? 'Password Protected' : 'Open Link Access'}
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800 space-y-2">
            <span className="text-[10px] uppercase font-mono-tech text-slate-400 font-semibold block">
              Target Device
            </span>
            <span className="text-slate-100 font-semibold font-mono-tech">
              {session.device.name} ({session.device.ip})
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-zinc-800">
          <button
            onClick={() => setCurrentScreen('remote-viewer')}
            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Join Session as Viewer</span>
          </button>
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="bg-zinc-800 hover:bg-zinc-700 text-slate-300 font-medium text-xs px-4 py-2.5 rounded-lg transition-colors"
          >
            Return to Console
          </button>
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-500/30 text-xs px-4 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
          >
            <XCircle className="w-4 h-4" />
            <span>End Session Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
