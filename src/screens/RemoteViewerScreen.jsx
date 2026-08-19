import React, { useState, useEffect } from 'react';
import { 
  Monitor, 
  Wifi, 
  Activity, 
  Shield, 
  MousePointer, 
  Keyboard, 
  Clipboard, 
  FolderSync, 
  Maximize2, 
  Minimize2, 
  LogOut, 
  Settings, 
  Lock, 
  CheckCircle, 
  Clock, 
  X, 
  Upload, 
  FileText, 
  Download, 
  AlertTriangle,
  Play,
  RotateCcw,
  Check,
  Terminal,
  Cpu,
  Layers,
  ChevronRight
} from 'lucide-react';
import Tooltip from '../components/Tooltip';

export default function RemoteViewerScreen({ setCurrentScreen, selectedDevice }) {
  const device = selectedDevice || { name: 'dev-workstation-01', os: 'Ubuntu 24.04 LTS', ip: '192.168.1.104' };

  // Control Toolbar States
  const [mouseActive, setMouseActive] = useState(true);
  const [keyboardActive, setKeyboardActive] = useState(true);
  const [clipboardActive, setClipboardActive] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSecurityPanel, setShowSecurityPanel] = useState(false);
  const [showFileTransferModal, setShowFileTransferModal] = useState(false);
  const [showDisconnectModal, setShowDisconnectModal] = useState(false);
  
  // Real-time WebRTC stats
  const [fps, setFps] = useState(60);
  const [latency, setLatency] = useState(14);
  const [connectionType, setConnectionType] = useState('P2P Direct (STUN)');
  const [streamTime, setStreamTime] = useState(2535); // seconds

  // Simulated desktop state inside remote window
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState([
    'ubuntu@dev-workstation-01:~$ remotex-agent --status',
    '[OK] WebRTC Datachannel connected. Cipher: AES-256-GCM',
    '[OK] Remote desktop frame resolution: 2560x1440 @ 60fps',
    'ubuntu@dev-workstation-01:~$ docker ps --format "table {{.Names}}\t{{.Status}}"',
    'NAMES                 STATUS',
    'remotex-signaling     Up 4 days (healthy)',
    'postgres-db           Up 12 days (healthy)',
    'redis-cache           Up 12 days (healthy)'
  ]);

  // Live timer for session duration
  useEffect(() => {
    const interval = setInterval(() => {
      setStreamTime(prev => prev + 1);
      // Small random jitter for realism
      setLatency(12 + Math.floor(Math.random() * 5));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatStreamDuration = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;
    const cmd = terminalInput.trim();
    setTerminalLogs(prev => [
      ...prev,
      `ubuntu@dev-workstation-01:~$ ${cmd}`,
      `Executing command '${cmd}'... Success [Exit Code 0]`
    ]);
    setTerminalInput('');
  };

  return (
    <div className={`min-h-[calc(100vh-57px)] bg-[#050508] text-slate-100 flex flex-col relative select-none ${isFullscreen ? 'fixed inset-0 z-50 bg-black h-screen' : ''}`}>
      {/* 1. TOP FLOATING REMOTE TOOLBAR */}
      <div className="bg-zinc-900/90 border-b border-zinc-800 px-4 py-2.5 flex items-center justify-between gap-4 z-30 shadow-xl backdrop-blur-md">
        {/* Left: Device Telemetry */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="font-mono-tech font-bold text-xs text-slate-100 tracking-wide">
              {device.name}
            </span>
            <span className="text-[10px] text-slate-400 hidden sm:inline font-mono-tech">
              ({device.os})
            </span>
          </div>

          <div className="hidden md:flex items-center gap-3 text-[11px] font-mono-tech border-l border-zinc-800 pl-4">
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <Wifi className="w-3 h-3" />
              {connectionType}
            </span>
            <span className="text-slate-400">Latency: <strong className="text-slate-200">{latency}ms</strong></span>
            <span className="text-slate-400">FPS: <strong className="text-slate-200">{fps}</strong></span>
          </div>
        </div>

        {/* Center: Remote Control Actions Toolbar */}
        <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800 text-xs">
          <button
            onClick={() => setMouseActive(!mouseActive)}
            className={`p-1.5 rounded transition-colors flex items-center gap-1 ${mouseActive ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40' : 'text-slate-500 hover:text-slate-300'}`}
            title="Toggle Mouse Input"
          >
            <MousePointer className="w-3.5 h-3.5" />
            <span className="hidden lg:inline text-[11px]">Mouse</span>
          </button>

          <button
            onClick={() => setKeyboardActive(!keyboardActive)}
            className={`p-1.5 rounded transition-colors flex items-center gap-1 ${keyboardActive ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40' : 'text-slate-500 hover:text-slate-300'}`}
            title="Toggle Keyboard Input"
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span className="hidden lg:inline text-[11px]">Keyboard</span>
          </button>

          <button
            onClick={() => setClipboardActive(!clipboardActive)}
            className={`p-1.5 rounded transition-colors flex items-center gap-1 ${clipboardActive ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40' : 'text-slate-500 hover:text-slate-300'}`}
            title="Toggle Clipboard Sync"
          >
            <Clipboard className="w-3.5 h-3.5" />
            <span className="hidden lg:inline text-[11px]">Clipboard</span>
          </button>

          <button
            onClick={() => setShowFileTransferModal(true)}
            className="p-1.5 rounded text-slate-300 hover:bg-zinc-800 hover:text-slate-100 transition-colors flex items-center gap-1"
            title="Open File Transfer"
          >
            <FolderSync className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden lg:inline text-[11px]">Files</span>
          </button>
        </div>

        {/* Right: Security Side Panel & Disconnect */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSecurityPanel(!showSecurityPanel)}
            className={`p-1.5 rounded-lg border text-xs flex items-center gap-1.5 transition-colors ${showSecurityPanel ? 'bg-blue-600 text-white border-blue-500' : 'bg-zinc-950 border-zinc-800 text-slate-300 hover:border-zinc-700'}`}
            title="Open Security Panel"
          >
            <Shield className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-medium">Security</span>
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-slate-300 hover:text-slate-100 transition-colors"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => setShowDisconnectModal(true)}
            className="bg-rose-950/60 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 text-xs px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Disconnect</span>
          </button>
        </div>
      </div>

      {/* 2. MAIN REMOTE DESKTOP WORKSPACE (SIMULATED OS SCREEN) */}
      <div className="flex-1 relative flex items-center justify-center p-4 overflow-hidden">
        {/* Simulated Remote Screen Frame */}
        <div className="w-full h-full max-w-7xl bg-[#09090e] border border-zinc-800/90 rounded-xl overflow-hidden shadow-2xl flex flex-col justify-between relative group">
          
          {/* Remote OS Top Bar (Ubuntu Desktop simulation) */}
          <div className="bg-[#12121c] px-4 py-1.5 border-b border-zinc-800 flex items-center justify-between text-xs text-slate-300 font-mono-tech">
            <div className="flex items-center gap-3">
              <span className="font-bold text-blue-400">Ubuntu Workstation Desktop</span>
              <span className="text-[11px] text-slate-500">2560 x 1440 @ 60Hz</span>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-slate-400">
              <span>CPU: 14%</span>
              <span>RAM: 6.2GB</span>
              <span>Wed Aug 19 20:41</span>
            </div>
          </div>

          {/* Remote Interactive Windows Area */}
          <div className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-auto">
            {/* Window 1: Interactive Terminal */}
            <div className="lg:col-span-7 bg-[#0b0b12] border border-zinc-800 rounded-lg shadow-xl flex flex-col justify-between overflow-hidden">
              <div className="bg-zinc-900 px-3 py-2 border-b border-zinc-800 flex items-center justify-between text-xs font-mono-tech">
                <span className="text-slate-300 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-blue-400" />
                  Terminal - ubuntu@dev-workstation-01
                </span>
                <span className="text-[10px] text-emerald-400">Interactive</span>
              </div>
              <div className="p-4 font-mono-tech text-xs space-y-2 overflow-y-auto max-h-72">
                {terminalLogs.map((log, idx) => (
                  <p key={idx} className={log.includes('[OK]') ? 'text-emerald-400' : log.includes('$') ? 'text-slate-200' : 'text-slate-400'}>
                    {log}
                  </p>
                ))}
                <form onSubmit={handleTerminalSubmit} className="flex items-center gap-1 pt-1 text-slate-200">
                  <span className="text-blue-400">ubuntu@dev-workstation-01:~$</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder="Type bash command..."
                    className="flex-1 bg-transparent border-none focus:outline-none font-mono-tech text-xs text-slate-100"
                  />
                </form>
              </div>
            </div>

            {/* Window 2: VS Code / System Process Monitor */}
            <div className="lg:col-span-5 bg-[#0b0b12] border border-zinc-800 rounded-lg shadow-xl p-4 space-y-4 font-mono-tech text-xs">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-slate-200 font-semibold flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  Live Host Processes
                </span>
                <span className="text-[10px] text-slate-500">PID 1 - htop</span>
              </div>

              <div className="space-y-2 text-[11px]">
                <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex justify-between">
                  <span className="text-slate-300">remotex-agent (v2.4.1)</span>
                  <span className="text-emerald-400">0.4% CPU</span>
                </div>
                <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex justify-between">
                  <span className="text-slate-300">node /var/app/server.js</span>
                  <span className="text-blue-400">3.1% CPU</span>
                </div>
                <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex justify-between">
                  <span className="text-slate-300">dockerd daemon</span>
                  <span className="text-slate-400">1.8% CPU</span>
                </div>
              </div>

              <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800 text-[11px] text-slate-400 space-y-1">
                <span className="text-blue-400 font-semibold block">WebRTC Data Channel Health</span>
                <p>Packets Lost: 0 • Bitrate: 18.4 Mbps • Frame Dropped: 0</p>
              </div>
            </div>
          </div>

          {/* Bottom Remote OS Dock */}
          <div className="bg-[#12121c] px-6 py-2 border-t border-zinc-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-3 font-mono-tech text-[11px]">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                WebRTC AES-GCM Encrypted Stream
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <span>Stream Duration: <strong className="text-slate-200 font-mono-tech">{formatStreamDuration(streamTime)}</strong></span>
            </div>
          </div>
        </div>

        {/* 3. SCREEN 8: SECURITY & SESSION SIDE PANEL SLIDE-OVER */}
        {showSecurityPanel && (
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-zinc-900 border-l border-zinc-800 shadow-2xl p-5 z-40 overflow-y-auto space-y-6 animate-slideLeft">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-xs font-semibold text-slate-100 uppercase tracking-wider font-mono-tech flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-400" />
                Security & Session Panel
              </h3>
              <button 
                onClick={() => setShowSecurityPanel(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Recording Indicator */}
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 font-mono-tech">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>● RECORDING ACTIVE (Encrypted Log)</span>
            </div>

            {/* Session Stats */}
            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b border-zinc-800/60 pb-2">
                <span className="text-slate-400">Session Duration:</span>
                <span className="font-mono-tech text-slate-100">{formatStreamDuration(streamTime)}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800/60 pb-2">
                <span className="text-slate-400">Session Expiration:</span>
                <span className="font-mono-tech text-blue-400">00:34:25 remaining</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800/60 pb-2">
                <span className="text-slate-400">Viewer Identity:</span>
                <span className="text-slate-200 truncate">alex.dev@remotex.io</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800/60 pb-2">
                <span className="text-slate-400">Viewer IP:</span>
                <span className="font-mono-tech text-slate-200">198.51.100.42</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800/60 pb-2">
                <span className="text-slate-400">Access Mode:</span>
                <span className="text-emerald-400 font-mono-tech">Approval Required</span>
              </div>
            </div>

            {/* Live Permissions Matrix */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider font-mono-tech">
                Active Session Permissions
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded bg-zinc-950 border border-zinc-800">
                  <span className="text-slate-300">Mouse Input</span>
                  <button onClick={() => setMouseActive(!mouseActive)} className={`text-[10px] px-2 py-0.5 rounded font-mono-tech ${mouseActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-zinc-800 text-slate-500'}`}>
                    {mouseActive ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-zinc-950 border border-zinc-800">
                  <span className="text-slate-300">Keyboard Control</span>
                  <button onClick={() => setKeyboardActive(!keyboardActive)} className={`text-[10px] px-2 py-0.5 rounded font-mono-tech ${keyboardActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-zinc-800 text-slate-500'}`}>
                    {keyboardActive ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-zinc-950 border border-zinc-800">
                  <span className="text-slate-300">Clipboard Sync</span>
                  <button onClick={() => setClipboardActive(!clipboardActive)} className={`text-[10px] px-2 py-0.5 rounded font-mono-tech ${clipboardActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-zinc-800 text-slate-500'}`}>
                    {clipboardActive ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>
              </div>
            </div>

            {/* Instant Revoke Danger Action */}
            <button
              onClick={() => {
                setShowSecurityPanel(false);
                setCurrentScreen('dashboard');
              }}
              className="w-full bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs py-2.5 rounded-lg transition-colors shadow-lg shadow-rose-600/20 flex items-center justify-center gap-2"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Revoke Session Instantly</span>
            </button>
          </div>
        )}
      </div>

      {/* 4. FILE TRANSFER OVERLAY MODAL */}
      {showFileTransferModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <FolderSync className="w-4 h-4 text-blue-400" />
                <span>Bi-directional File Transfer</span>
              </h3>
              <button onClick={() => setShowFileTransferModal(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drag & Drop Box */}
            <div className="border-2 border-dashed border-zinc-700 hover:border-blue-500 rounded-xl p-6 text-center space-y-2 cursor-pointer transition-colors bg-zinc-950">
              <Upload className="w-8 h-8 text-blue-400 mx-auto" />
              <p className="text-xs text-slate-200 font-medium">Drag & Drop files to send to Remote Host</p>
              <p className="text-[10px] text-slate-500">Encrypted via WebRTC Datachannel (Max 500MB)</p>
            </div>

            {/* Transfer Queue */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono-tech text-slate-400 uppercase">Transfer Activity</span>
              <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <div>
                    <span className="text-slate-200 block text-xs">app-logs-2026.zip</span>
                    <span className="text-[10px] text-slate-500">14.2 MB • Sent to host</span>
                  </div>
                </div>
                <span className="text-emerald-400 font-mono-tech text-[10px]">100% DONE</span>
              </div>
            </div>

            <button
              onClick={() => setShowFileTransferModal(false)}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-slate-200 text-xs py-2 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* 5. DISCONNECT CONFIRMATION MODAL */}
      {showDisconnectModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl max-w-sm w-full p-6 space-y-4 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
              <LogOut className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-100">Disconnect Remote Session?</h3>
              <p className="text-xs text-slate-400">
                Closing the viewer will terminate the peer-to-peer WebRTC connection with <span className="text-slate-200 font-mono-tech">{device.name}</span>.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowDisconnectModal(false)}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-slate-300 text-xs py-2.5 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowDisconnectModal(false);
                  setCurrentScreen('dashboard');
                }}
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs py-2.5 rounded-lg transition-colors"
              >
                Confirm Disconnect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
