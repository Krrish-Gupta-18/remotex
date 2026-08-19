import React, { useState } from 'react';
import { 
  Shield, 
  Terminal, 
  Monitor, 
  ChevronDown, 
  AlertTriangle, 
  Play, 
  Layers,
  Key,
  Lock,
  History,
  Settings,
  UserCheck,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export default function Navbar({ 
  currentScreen, 
  setCurrentScreen, 
  directAccessActive, 
  directAccessTimeLeft,
  onOpenEmergencyModal 
}) {
  const [screenMenuOpen, setScreenMenuOpen] = useState(false);

  const screensList = [
    { id: 'landing', label: '1. Landing Page', icon: Monitor, category: 'Public' },
    { id: 'auth', label: '2. Login / Sign Up', icon: Lock, category: 'Public' },
    { id: 'dashboard', label: '3. Main Dashboard', icon: Terminal, category: 'App' },
    { id: 'create-session', label: '4. Create Remote Session', icon: Key, category: 'App' },
    { id: 'session-created', label: '5. Session Created Link', icon: CheckCircle2, category: 'App' },
    { id: 'host-approval', label: '6. Host Approval Screen', icon: UserCheck, category: 'Security' },
    { id: 'remote-viewer', label: '7. Remote Desktop Viewer', icon: Monitor, category: 'Core' },
    { id: 'security-panel', label: '8. Security & Session Panel', icon: Shield, category: 'Core' },
    { id: 'devices', label: '9. Devices Manager', icon: Terminal, category: 'App' },
    { id: 'session-history', label: '10. Session History Audit', icon: History, category: 'App' },
    { id: 'settings', label: '11. System Settings', icon: Settings, category: 'App' },
    { id: 'emergency-access', label: '12. Emergency Direct Access', icon: AlertTriangle, category: 'Security' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-800/80 px-4 lg:px-8 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand logo & tagline */}
        <div className="flex items-center gap-6">
          <div 
            onClick={() => setCurrentScreen('landing')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-slate-100 group-hover:border-blue-500/80 transition-colors shadow-sm">
              <Shield className="w-4 h-4 text-blue-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-slate-100 text-base tracking-wide flex items-center gap-1.5 font-mono-tech">
                Remote<span className="text-blue-400">X</span>
                <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-800/90 text-slate-400 border border-zinc-700/60">
                  Infrastructure
                </span>
              </span>
            </div>
          </div>

          {/* Standard nav links */}
          <nav className="hidden md:flex items-center gap-5 text-xs text-slate-400">
            <button 
              onClick={() => setCurrentScreen('landing')} 
              className={`hover:text-slate-200 transition-colors ${currentScreen === 'landing' ? 'text-slate-100 font-medium' : ''}`}
            >
              Overview
            </button>
            <button 
              onClick={() => setCurrentScreen('dashboard')} 
              className={`hover:text-slate-200 transition-colors ${['dashboard', 'devices', 'session-history'].includes(currentScreen) ? 'text-slate-100 font-medium' : ''}`}
            >
              Console
            </button>
            <button 
              onClick={() => setCurrentScreen('create-session')} 
              className={`hover:text-slate-200 transition-colors ${currentScreen === 'create-session' ? 'text-slate-100 font-medium' : ''}`}
            >
              Session Config
            </button>
            <button 
              onClick={() => setCurrentScreen('remote-viewer')} 
              className={`hover:text-slate-200 transition-colors ${currentScreen === 'remote-viewer' ? 'text-slate-100 font-medium' : ''}`}
            >
              WebRTC Viewer
            </button>
          </nav>
        </div>

        {/* Emergency Access Pill & Screen quick switch dropdown */}
        <div className="flex items-center gap-3">
          {/* Active Direct Access Status Indicator */}
          {directAccessActive && (
            <div 
              onClick={onOpenEmergencyModal}
              className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/40 text-amber-300 text-xs px-3 py-1.5 rounded-full cursor-pointer hover:bg-amber-500/20 transition-all animate-pulse-subtle"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-mono-tech font-medium text-[11px]">Direct Access Active ({directAccessTimeLeft})</span>
            </div>
          )}

          {/* Screen Navigation Quick Switcher */}
          <div className="relative">
            <button
              onClick={() => setScreenMenuOpen(!screenMenuOpen)}
              className="flex items-center gap-2 bg-zinc-900 border border-zinc-700/80 hover:border-zinc-500 text-slate-200 px-3 py-1.5 rounded-md text-xs font-mono-tech transition-colors shadow-sm"
              title="Navigate to any of the 12 screens"
            >
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Screen View:</span>
              <span className="text-blue-300 font-medium">
                {screensList.find(s => s.id === currentScreen)?.label.split('. ')[1] || 'Select Screen'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {screenMenuOpen && (
              <div 
                className="absolute right-0 mt-2 w-64 bg-zinc-900 border border-zinc-700 rounded-lg shadow-2xl z-50 py-2 text-xs overflow-hidden"
                onMouseLeave={() => setScreenMenuOpen(false)}
              >
                <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-slate-400 font-semibold border-b border-zinc-800 flex justify-between items-center">
                  <span>RemoteX Screen Navigator</span>
                  <span className="text-zinc-500">12 Views</span>
                </div>
                <div className="max-h-80 overflow-y-auto py-1">
                  {screensList.map((sc) => {
                    const IconComp = sc.icon;
                    const isCurrent = currentScreen === sc.id;
                    return (
                      <button
                        key={sc.id}
                        onClick={() => {
                          setCurrentScreen(sc.id);
                          setScreenMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 flex items-center justify-between transition-colors ${
                          isCurrent 
                            ? 'bg-blue-600/15 text-blue-300 font-medium border-l-2 border-blue-500' 
                            : 'text-slate-300 hover:bg-zinc-800 hover:text-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <IconComp className={`w-3.5 h-3.5 ${isCurrent ? 'text-blue-400' : 'text-slate-400'}`} />
                          <span className="truncate">{sc.label}</span>
                        </div>
                        <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-zinc-800 text-slate-500 border border-zinc-700/50">
                          {sc.category}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Action CTA */}
          {currentScreen === 'landing' || currentScreen === 'auth' ? (
            <button
              onClick={() => setCurrentScreen('auth')}
              className="bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors shadow-sm flex items-center gap-1.5"
            >
              Sign In
            </button>
          ) : (
            <button
              onClick={() => setCurrentScreen('create-session')}
              className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Create Session</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
