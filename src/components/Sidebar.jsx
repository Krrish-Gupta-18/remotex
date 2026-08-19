import React from 'react';
import { 
  LayoutDashboard, 
  Monitor, 
  KeyRound, 
  History, 
  Settings, 
  ShieldAlert, 
  Activity, 
  User, 
  Plus, 
  Wifi, 
  Lock,
  LogOut,
  ChevronRight
} from 'lucide-react';

export default function Sidebar({ currentScreen, setCurrentScreen, onOpenEmergencyModal }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'devices', label: 'Devices', icon: Monitor, badge: '2 Online' },
    { id: 'create-session', label: 'New Session', icon: KeyRound },
    { id: 'session-history', label: 'Session History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 shrink-0 bg-[#0c0c10] border-r border-zinc-800/80 flex flex-col justify-between h-[calc(100vh-57px)] sticky top-[57px]">
      {/* Upper navigation */}
      <div className="p-3 space-y-4">
        {/* Quick Action Button */}
        <button 
          onClick={() => setCurrentScreen('create-session')}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-3.5 py-2.5 rounded-lg flex items-center justify-between shadow-sm transition-all group"
        >
          <span className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            <span>Create Session</span>
          </span>
          <ChevronRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Main Nav Links */}
        <nav className="space-y-1">
          <div className="px-3 py-1 text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
            Workspace
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                  isActive 
                    ? 'bg-zinc-800/90 text-slate-100 border border-zinc-700/60 shadow-sm' 
                    : 'text-slate-400 hover:bg-zinc-900 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-1.5 py-0.5 rounded font-mono-tech">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Security Section */}
        <div className="pt-2 space-y-1 border-t border-zinc-800/60">
          <div className="px-3 py-1 text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
            Security Controls
          </div>
          <button
            onClick={() => setCurrentScreen('host-approval')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors ${
              currentScreen === 'host-approval' 
                ? 'bg-zinc-800/90 text-slate-100 border border-zinc-700/60' 
                : 'text-slate-400 hover:bg-zinc-900 hover:text-slate-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-slate-400" />
              <span>Host Approval</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          </button>

          <button
            onClick={onOpenEmergencyModal}
            className="w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium text-amber-400 hover:bg-amber-500/10 border border-amber-500/20 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Emergency Direct</span>
            </div>
            <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono-tech">
              Bypass
            </span>
          </button>
        </div>
      </div>

      {/* User Profile & System Status at bottom */}
      <div className="p-3 border-t border-zinc-800/80 bg-zinc-950/40">
        <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-zinc-900/80 border border-zinc-800">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded-md bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center font-bold text-xs shrink-0 font-mono-tech">
              AD
            </div>
            <div className="flex flex-col truncate">
              <span className="text-xs font-medium text-slate-200 truncate">Alex Dev</span>
              <span className="text-[10px] text-slate-400 truncate">admin@remotex.io</span>
            </div>
          </div>
          <button 
            onClick={() => setCurrentScreen('auth')} 
            className="text-slate-400 hover:text-slate-200 p-1 transition-colors"
            title="Sign out"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* System Health Status */}
        <div className="mt-2.5 px-2 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>WebRTC P2P Ready</span>
          </div>
          <span className="font-mono-tech text-[10px] text-slate-400">v2.4.1</span>
        </div>
      </div>
    </aside>
  );
}
