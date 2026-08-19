import React, { useState } from 'react';
import { 
  Monitor, 
  Search, 
  Filter, 
  Grid, 
  List, 
  Play, 
  MoreVertical, 
  ShieldCheck, 
  RefreshCw, 
  Server, 
  Plus, 
  Check, 
  Clock,
  AlertTriangle
} from 'lucide-react';
import { MOCK_DEVICES } from '../mockData';

export default function DevicesScreen({ setCurrentScreen, setSelectedDevice }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // 'all' | 'online' | 'offline'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const filteredDevices = MOCK_DEVICES.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.ip.includes(searchQuery);
    const matchesFilter = filterStatus === 'all' ? true : d.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleConnect = (dev) => {
    setSelectedDevice(dev);
    setCurrentScreen('remote-viewer');
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Title & Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight flex items-center gap-2.5">
            <Monitor className="w-6 h-6 text-blue-400" />
            <span>Registered Host Devices</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage infrastructure agents, check security posture, and initiate WebRTC remote sessions.
          </p>
        </div>

        <button
          onClick={() => setCurrentScreen('settings')}
          className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg transition-all shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Host Agent</span>
        </button>
      </div>

      {/* Filter and Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-900/80 p-3 rounded-xl border border-zinc-800 text-xs">
        <div className="flex items-center gap-3 w-full sm:w-auto flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by hostname or IP..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-2 text-slate-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500 font-mono-tech"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          {/* Status Filter Buttons */}
          <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-800">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1 rounded-md transition-colors ${filterStatus === 'all' ? 'bg-zinc-800 text-slate-100' : 'text-slate-400 hover:text-slate-200'}`}
            >
              All ({MOCK_DEVICES.length})
            </button>
            <button
              onClick={() => setFilterStatus('online')}
              className={`px-3 py-1 rounded-md transition-colors ${filterStatus === 'online' ? 'bg-zinc-800 text-slate-100' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Online
            </button>
            <button
              onClick={() => setFilterStatus('offline')}
              className={`px-3 py-1 rounded-md transition-colors ${filterStatus === 'offline' ? 'bg-zinc-800 text-slate-100' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Offline
            </button>
          </div>

          {/* Grid vs List View Toggle */}
          <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-800 text-slate-400">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-zinc-800 text-slate-100' : 'hover:text-slate-200'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-zinc-800 text-slate-100' : 'hover:text-slate-200'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Devices View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDevices.map((dev) => (
            <div
              key={dev.id}
              className="p-5 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4 shadow-sm group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center font-mono-tech text-sm">
                      {dev.osType === 'linux' ? '🐧' : dev.osType === 'mac' ? '🍎' : '🪟'}
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-100 font-mono-tech group-hover:text-blue-400 transition-colors">
                        {dev.name}
                      </h3>
                      <span className="text-[11px] text-slate-400 block">{dev.os}</span>
                    </div>
                  </div>

                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono-tech font-medium flex items-center gap-1 ${
                    dev.status === 'online' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                      : dev.status === 'idle'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      : 'bg-zinc-800 text-slate-500 border border-zinc-700'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${dev.status === 'online' ? 'bg-emerald-400' : dev.status === 'idle' ? 'bg-amber-400' : 'bg-slate-500'}`}></span>
                    {dev.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 pt-2 border-t border-zinc-800/80 font-mono-tech">
                  <div>
                    <span className="text-zinc-600 block text-[10px]">IP ADDRESS</span>
                    <span className="text-slate-300">{dev.ip}</span>
                  </div>
                  <div>
                    <span className="text-zinc-600 block text-[10px]">AGENT VERSION</span>
                    <span className="text-slate-300">{dev.agentVersion}</span>
                  </div>
                  <div>
                    <span className="text-zinc-600 block text-[10px]">LOCATION</span>
                    <span className="text-slate-300">{dev.location}</span>
                  </div>
                  <div>
                    <span className="text-zinc-600 block text-[10px]">LAST ONLINE</span>
                    <span className="text-slate-300">{dev.lastSeen}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  {dev.securityPosture}
                </span>

                <button
                  onClick={() => handleConnect(dev)}
                  disabled={dev.status === 'offline'}
                  className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-medium text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Connect</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List Table View */
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 overflow-hidden shadow-xl">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-zinc-950 text-slate-400 uppercase font-mono-tech text-[10px] border-b border-zinc-800">
              <tr>
                <th className="p-3.5">Device Hostname</th>
                <th className="p-3.5">OS Platform</th>
                <th className="p-3.5">IP Address</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Agent Build</th>
                <th className="p-3.5">Security Policy</th>
                <th className="p-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {filteredDevices.map((dev) => (
                <tr key={dev.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="p-3.5 font-mono-tech font-semibold text-slate-100">{dev.name}</td>
                  <td className="p-3.5 text-slate-400">{dev.os}</td>
                  <td className="p-3.5 font-mono-tech text-slate-300">{dev.ip}</td>
                  <td className="p-3.5">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono-tech ${
                      dev.status === 'online' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-800 text-slate-500'
                    }`}>
                      {dev.status}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono-tech text-slate-400">{dev.agentVersion}</td>
                  <td className="p-3.5 text-slate-400">{dev.securityPosture}</td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => handleConnect(dev)}
                      disabled={dev.status === 'offline'}
                      className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs px-3 py-1 rounded transition-colors"
                    >
                      Connect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
