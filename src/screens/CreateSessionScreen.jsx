import React, { useState } from 'react';
import { 
  KeyRound, 
  ShieldAlert, 
  ShieldCheck, 
  Clock, 
  Lock, 
  UserCheck, 
  Eye, 
  MousePointer, 
  Keyboard, 
  Clipboard, 
  FolderSync, 
  AlertTriangle, 
  ChevronRight, 
  Check, 
  Info,
  Server
} from 'lucide-react';
import { MOCK_DEVICES } from '../mockData';
import Tooltip from '../components/Tooltip';

export default function CreateSessionScreen({ setCurrentScreen, setCreatedSessionData }) {
  const [selectedDeviceId, setSelectedDeviceId] = useState(MOCK_DEVICES[0].id);
  const [expiration, setExpiration] = useState('1h');
  const [accessMode, setAccessMode] = useState('approval'); // 'approval' | 'password' | 'open'
  const [permissions, setPermissions] = useState({
    viewScreen: true,
    controlMouse: true,
    controlKeyboard: true,
    clipboard: true,
    fileTransfer: false
  });
  const [advancedOptions, setAdvancedOptions] = useState({
    requireViewerAuth: true,
    singleUseSession: true,
    maxDurationMinutes: 60
  });

  const selectedDevice = MOCK_DEVICES.find(d => d.id === selectedDeviceId) || MOCK_DEVICES[0];

  const handleTogglePermission = (key) => {
    setPermissions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCreateSession = (e) => {
    e.preventDefault();
    const sessionObj = {
      id: `sess_${Math.random().toString(36).substring(2, 10)}`,
      device: selectedDevice,
      expiration,
      accessMode,
      permissions,
      advancedOptions,
      password: accessMode === 'password' ? 'rx-pass-8921' : null,
      createdAt: new Date().toLocaleTimeString()
    };
    setCreatedSessionData(sessionObj);
    setCurrentScreen('session-created');
  };

  // Calculate overall policy risk score
  const isHighRisk = accessMode === 'open' || (accessMode === 'password' && permissions.fileTransfer);
  const securityScore = accessMode === 'approval' ? 'Strict (High Security)' : accessMode === 'password' ? 'Moderate' : 'Unrestricted (Low Security)';

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Screen Title */}
      <div className="border-b border-zinc-800 pb-4">
        <h1 className="text-2xl font-bold text-slate-100 tracking-tight flex items-center gap-2.5">
          <KeyRound className="w-6 h-6 text-blue-400" />
          <span>Configure Remote Session Policy</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Establish cryptographic peer tokens, permission boundaries, and access approval criteria.
        </p>
      </div>

      <form onSubmit={handleCreateSession} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 columns: Session Options */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section 1: Select Host Device */}
          <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-4">
            <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Server className="w-4 h-4 text-blue-400" />
              <span>1. Select Host Device</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MOCK_DEVICES.map((dev) => (
                <div
                  key={dev.id}
                  onClick={() => setSelectedDeviceId(dev.id)}
                  className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                    selectedDeviceId === dev.id
                      ? 'bg-blue-600/10 border-blue-500 text-slate-100 shadow-sm'
                      : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech font-semibold text-xs text-slate-100">{dev.name}</span>
                    <span className={`w-2 h-2 rounded-full ${dev.status === 'online' ? 'bg-emerald-400' : 'bg-slate-600'}`}></span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">{dev.os} • {dev.ip}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Access Modes */}
          <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-400" />
                <span>2. Connection Access Mode</span>
              </label>
              <span className="text-xs text-slate-400">Choose authentication policy</span>
            </div>

            <div className="space-y-3">
              {/* Option A: Approval Required */}
              <div
                onClick={() => setAccessMode('approval')}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                  accessMode === 'approval'
                    ? 'bg-zinc-800/90 border-blue-500/90 text-slate-100 ring-1 ring-blue-500/50'
                    : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700 text-slate-400'
                }`}
              >
                <div className="mt-0.5">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    accessMode === 'approval' ? 'border-blue-400 bg-blue-500' : 'border-zinc-600'
                  }`}>
                    {accessMode === 'approval' && <Check className="w-3 h-3 text-white" />}
                  </div>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-100">Option A: Approval Required</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono-tech border border-emerald-500/30">
                      RECOMMENDED
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    The host user must manually accept every connection request before stream initiation.
                  </p>
                </div>
              </div>

              {/* Option B: Password Access */}
              <div
                onClick={() => setAccessMode('password')}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                  accessMode === 'password'
                    ? 'bg-zinc-800/90 border-blue-500/90 text-slate-100 ring-1 ring-blue-500/50'
                    : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700 text-slate-400'
                }`}
              >
                <div className="mt-0.5">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    accessMode === 'password' ? 'border-blue-400 bg-blue-500' : 'border-zinc-600'
                  }`}>
                    {accessMode === 'password' && <Check className="w-3 h-3 text-white" />}
                  </div>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-100">Option B: Password Access</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 font-mono-tech border border-blue-500/30">
                      PROTECTED
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Anyone with the secure link and auto-generated session password can connect without host approval.
                  </p>
                </div>
              </div>

              {/* Option C: Open Link (Warning) */}
              <div
                onClick={() => setAccessMode('open')}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                  accessMode === 'open'
                    ? 'bg-amber-950/20 border-amber-500/80 text-amber-200 ring-1 ring-amber-500/40'
                    : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700 text-slate-400'
                }`}
              >
                <div className="mt-0.5">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    accessMode === 'open' ? 'border-amber-400 bg-amber-500' : 'border-zinc-600'
                  }`}>
                    {accessMode === 'open' && <Check className="w-3 h-3 text-black" />}
                  </div>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-100 flex items-center gap-1.5">
                      Option C: Open Link Access
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 font-mono-tech border border-rose-500/30 font-semibold">
                      LEAST SECURE
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Anyone with the link can attempt to connect without password or host approval. Enforce expiration strictly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Granular Permissions */}
          <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-4">
            <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-blue-400" />
              <span>3. Granular Ephemeral Permissions</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800 cursor-pointer hover:border-zinc-700">
                <span className="flex items-center gap-2 text-slate-200">
                  <Eye className="w-4 h-4 text-blue-400" />
                  View Screen
                </span>
                <input
                  type="checkbox"
                  checked={permissions.viewScreen}
                  onChange={() => handleTogglePermission('viewScreen')}
                  className="rounded border-zinc-700 bg-zinc-900 text-blue-600 focus:ring-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800 cursor-pointer hover:border-zinc-700">
                <span className="flex items-center gap-2 text-slate-200">
                  <MousePointer className="w-4 h-4 text-blue-400" />
                  Control Mouse
                </span>
                <input
                  type="checkbox"
                  checked={permissions.controlMouse}
                  onChange={() => handleTogglePermission('controlMouse')}
                  className="rounded border-zinc-700 bg-zinc-900 text-blue-600 focus:ring-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800 cursor-pointer hover:border-zinc-700">
                <span className="flex items-center gap-2 text-slate-200">
                  <Keyboard className="w-4 h-4 text-blue-400" />
                  Control Keyboard
                </span>
                <input
                  type="checkbox"
                  checked={permissions.controlKeyboard}
                  onChange={() => handleTogglePermission('controlKeyboard')}
                  className="rounded border-zinc-700 bg-zinc-900 text-blue-600 focus:ring-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800 cursor-pointer hover:border-zinc-700">
                <span className="flex items-center gap-2 text-slate-200">
                  <Clipboard className="w-4 h-4 text-blue-400" />
                  Clipboard Sync
                </span>
                <input
                  type="checkbox"
                  checked={permissions.clipboard}
                  onChange={() => handleTogglePermission('clipboard')}
                  className="rounded border-zinc-700 bg-zinc-900 text-blue-600 focus:ring-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800 cursor-pointer hover:border-zinc-700 sm:col-span-2">
                <span className="flex items-center gap-2 text-slate-200">
                  <FolderSync className="w-4 h-4 text-blue-400" />
                  Bi-directional File Transfer
                </span>
                <input
                  type="checkbox"
                  checked={permissions.fileTransfer}
                  onChange={() => handleTogglePermission('fileTransfer')}
                  className="rounded border-zinc-700 bg-zinc-900 text-blue-600 focus:ring-0"
                />
              </label>
            </div>
          </div>

          {/* Section 4: Session Expiration */}
          <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-4">
            <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>4. Session Duration Limit</span>
            </label>

            <div className="flex flex-wrap gap-2 text-xs font-mono-tech">
              {['15m', '1h', '4h', '24h'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setExpiration(t)}
                  className={`px-4 py-2 rounded-lg border transition-colors ${
                    expiration === t
                      ? 'bg-blue-600 text-white border-blue-500 font-semibold'
                      : 'bg-zinc-950 border-zinc-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {t === '15m' ? '15 Minutes' : t === '1h' ? '1 Hour' : t === '4h' ? '4 Hours' : '24 Hours'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 columns: Security Summary Side Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-5 sticky top-20 shadow-xl">
            <div className="border-b border-zinc-800 pb-3">
              <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider font-mono-tech flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                Security Summary
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Target Host:</span>
                <span className="text-slate-100 font-mono-tech font-semibold">{selectedDevice.name}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Security Score:</span>
                <span className={`font-mono-tech text-[11px] px-2 py-0.5 rounded ${
                  accessMode === 'approval' 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                    : accessMode === 'password'
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                }`}>
                  {securityScore}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Max Expiration:</span>
                <span className="text-slate-200 font-mono-tech">{expiration}</span>
              </div>
            </div>

            {/* Warning Callout if Open Link */}
            {isHighRisk && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-300 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span>Increased Risk Configuration</span>
                </div>
                <p className="text-[11px] text-amber-200/80 leading-relaxed">
                  Open link mode allows unauthenticated viewers. Ensure session token link is kept private.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs py-3 rounded-lg transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              <span>Create Session</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
