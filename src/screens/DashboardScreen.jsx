import React from 'react';
import { 
  Monitor, 
  Wifi, 
  Activity, 
  KeyRound, 
  ArrowUpRight, 
  ShieldCheck, 
  Clock, 
  Plus, 
  Terminal, 
  Cpu, 
  HardDrive,
  UserCheck,
  ChevronRight,
  Zap,
  Play
} from 'lucide-react';
import { MOCK_DEVICES, MOCK_SESSION_HISTORY } from '../mockData';
import Tooltip from '../components/Tooltip';

export default function DashboardScreen({ setCurrentScreen, setSelectedDevice }) {
  const onlineDevices = MOCK_DEVICES.filter(d => d.status === 'online');
  const activeSessionsCount = 1;

  const handleConnectClick = (device) => {
    setSelectedDevice(device);
    // If strict approval, trigger approval flow or session creation
    if (device.securityPosture.includes('Approval')) {
      setCurrentScreen('host-approval');
    } else {
      setCurrentScreen('remote-viewer');
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800/80">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight flex items-center gap-2.5">
            Infrastructure Console
            <span className="text-xs font-mono-tech px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">
              Live Gateway
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time device status, WebRTC session monitoring, and access enforcement.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentScreen('create-session')}
            className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg transition-all shadow-md flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Remote Session</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Online Devices */}
        <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Online Devices</span>
            <Monitor className="w-4 h-4 text-blue-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-100 font-mono-tech">
              {onlineDevices.length} <span className="text-xs font-normal text-slate-500">/ {MOCK_DEVICES.length} Total</span>
            </span>
            <span className="text-xs text-emerald-400 font-mono-tech flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              2 Ready
            </span>
          </div>
        </div>

        {/* Active WebRTC Sessions */}
        <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active WebRTC Sessions</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-100 font-mono-tech">{activeSessionsCount}</span>
            <button 
              onClick={() => setCurrentScreen('security-panel')}
              className="text-xs text-blue-400 hover:underline flex items-center gap-0.5"
            >
              <span>Inspect</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Connection Health & Latency */}
        <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-1">
              <span>Connection Health</span>
              <Tooltip term="direct" />
            </div>
            <Wifi className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-100 font-mono-tech">14 <span className="text-xs font-normal text-slate-500">ms avg</span></span>
            <span className="text-xs text-emerald-400 font-mono-tech">99.99% P2P</span>
          </div>
        </div>

        {/* Security Posture */}
        <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Security Policy</span>
            <ShieldCheck className="w-4 h-4 text-blue-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-semibold text-emerald-400 font-mono-tech bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/30">
              Host Approval Enforced
            </span>
            <button 
              onClick={() => setCurrentScreen('settings')} 
              className="text-xs text-slate-400 hover:text-slate-200"
            >
              Config
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Devices List & Active Session Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Registered Host Devices Grid */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <Monitor className="w-4 h-4 text-blue-400" />
              <span>Registered Host Devices</span>
            </h2>
            <button
              onClick={() => setCurrentScreen('devices')}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
            >
              <span>View All Devices ({MOCK_DEVICES.length})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MOCK_DEVICES.map((device) => {
              const isOnline = device.status === 'online';
              return (
                <div
                  key={device.id}
                  className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4 group shadow-sm"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center text-slate-300 font-mono-tech text-xs">
                          {device.osType === 'linux' ? '🐧' : device.osType === 'mac' ? '🍎' : '🪟'}
                        </div>
                        <div>
                          <h3 className="text-xs font-semibold text-slate-100 font-mono-tech group-hover:text-blue-300 transition-colors">
                            {device.name}
                          </h3>
                          <span className="text-[11px] text-slate-400">{device.os}</span>
                        </div>
                      </div>

                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono-tech font-medium flex items-center gap-1 ${
                        isOnline 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                          : device.status === 'idle'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                          : 'bg-zinc-800 text-slate-500 border border-zinc-700'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-400' : device.status === 'idle' ? 'bg-amber-400' : 'bg-slate-500'}`}></span>
                        {device.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 pt-2 border-t border-zinc-800/80 font-mono-tech">
                      <div>
                        <span className="text-zinc-600 block text-[10px]">IP ADDRESS</span>
                        <span className="text-slate-300">{device.ip}</span>
                      </div>
                      <div>
                        <span className="text-zinc-600 block text-[10px]">LAST SEEN</span>
                        <span className="text-slate-300">{device.lastSeen}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-zinc-800/80">
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-blue-400" />
                      {device.securityPosture}
                    </span>

                    <button
                      onClick={() => handleConnectClick(device)}
                      disabled={!isOnline}
                      className="bg-zinc-800 hover:bg-blue-600 text-slate-200 hover:text-white disabled:opacity-40 disabled:hover:bg-zinc-800 font-medium text-xs px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Connect</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active WebRTC Session & Audit Log */}
        <div className="lg:col-span-4 space-y-6">
          {/* Active Session Card */}
          <div className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                Active WebRTC Stream
              </span>
              <span className="text-[10px] font-mono-tech text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/30">
                CONNECTED
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Target Host:</span>
                <span className="text-slate-200 font-mono-tech">dev-workstation-01</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Connected Viewer:</span>
                <span className="text-slate-200 truncate">alex.dev@remotex.io</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Encryption:</span>
                <span className="text-emerald-400 font-mono-tech">AES-GCM 256-bit</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Stream Duration:</span>
                <span className="text-slate-200 font-mono-tech">00:42:15</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => setCurrentScreen('remote-viewer')}
                className="w-1/2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium py-1.5 rounded-md transition-colors text-center"
              >
                Join Viewer
              </button>
              <button
                onClick={() => setCurrentScreen('security-panel')}
                className="w-1/2 bg-zinc-800 hover:bg-rose-600/80 text-slate-300 hover:text-white text-xs font-medium py-1.5 rounded-md transition-colors text-center"
              >
                Revoke Session
              </button>
            </div>
          </div>

          {/* Audit History Snapshot */}
          <div className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                Recent Audit Trail
              </span>
              <button
                onClick={() => setCurrentScreen('session-history')}
                className="text-[10px] text-blue-400 hover:underline"
              >
                Full Audit Log
              </button>
            </div>

            <div className="space-y-2.5">
              {MOCK_SESSION_HISTORY.slice(0, 3).map((item) => (
                <div key={item.id} className="p-2 rounded bg-zinc-950 border border-zinc-800/80 text-[11px] space-y-1">
                  <div className="flex items-center justify-between text-slate-300 font-mono-tech">
                    <span className="truncate">{item.device}</span>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded ${
                      item.result === 'Success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                    }`}>
                      {item.result}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400 text-[10px]">
                    <span>{item.viewer}</span>
                    <span>{item.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
