import React, { useState } from 'react';
import { 
  History, 
  Search, 
  Download, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Filter,
  Eye,
  FileText
} from 'lucide-react';
import { MOCK_SESSION_HISTORY } from '../mockData';

export default function SessionHistoryScreen() {
  const [filterResult, setFilterResult] = useState('all'); // 'all' | 'Success' | 'Denied by Host'
  const [selectedAuditItem, setSelectedAuditItem] = useState(null);

  const filtered = MOCK_SESSION_HISTORY.filter(item => {
    if (filterResult === 'all') return true;
    return item.result === filterResult;
  });

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight flex items-center gap-2.5">
            <History className="w-6 h-6 text-blue-400" />
            <span>Session Audit Log</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Immutable security audit trail of all remote session connections, permissions, and host approvals.
          </p>
        </div>

        <button
          onClick={() => alert('Exporting full audit log in CSV format...')}
          className="bg-zinc-800 hover:bg-zinc-700 text-slate-200 font-medium text-xs px-4 py-2.5 rounded-lg transition-colors flex items-center gap-2"
        >
          <Download className="w-4 h-4 text-blue-400" />
          <span>Export Audit Log (CSV)</span>
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex items-center justify-between bg-zinc-900/80 p-3 rounded-xl border border-zinc-800 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-mono-tech">Filter Result:</span>
          <button
            onClick={() => setFilterResult('all')}
            className={`px-3 py-1 rounded-md transition-colors ${filterResult === 'all' ? 'bg-zinc-800 text-slate-100' : 'text-slate-400 hover:text-slate-200'}`}
          >
            All Logs
          </button>
          <button
            onClick={() => setFilterResult('Success')}
            className={`px-3 py-1 rounded-md transition-colors ${filterResult === 'Success' ? 'bg-zinc-800 text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Successful
          </button>
          <button
            onClick={() => setFilterResult('Denied by Host')}
            className={`px-3 py-1 rounded-md transition-colors ${filterResult === 'Denied by Host' ? 'bg-zinc-800 text-rose-400' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Denied / Failed
          </button>
        </div>

        <span className="text-slate-500 font-mono-tech text-[11px]">
          Showing {filtered.length} Audit Records
        </span>
      </div>

      {/* Audit Log Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 overflow-hidden shadow-2xl">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-zinc-950 text-slate-400 uppercase font-mono-tech text-[10px] border-b border-zinc-800">
            <tr>
              <th className="p-3.5">Timestamp</th>
              <th className="p-3.5">Target Host</th>
              <th className="p-3.5">Viewer Identity & IP</th>
              <th className="p-3.5">Duration</th>
              <th className="p-3.5">Access Mode</th>
              <th className="p-3.5">Connection Type</th>
              <th className="p-3.5">Result</th>
              <th className="p-3.5 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/80">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-zinc-800/50 transition-colors">
                <td className="p-3.5 font-mono-tech text-slate-400">{item.timestamp}</td>
                <td className="p-3.5 font-mono-tech font-semibold text-slate-100">{item.device}</td>
                <td className="p-3.5">
                  <div className="flex flex-col">
                    <span className="text-slate-200 font-medium">{item.viewer}</span>
                    <span className="text-[10px] text-slate-500 font-mono-tech">{item.viewerIp}</span>
                  </div>
                </td>
                <td className="p-3.5 font-mono-tech text-slate-300">{item.duration}</td>
                <td className="p-3.5 text-slate-400">{item.accessMode}</td>
                <td className="p-3.5 font-mono-tech text-emerald-400 text-[11px]">{item.connectionType}</td>
                <td className="p-3.5">
                  <span className={`text-[10px] px-2 py-0.5 rounded font-mono-tech font-semibold ${
                    item.result === 'Success'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : item.result.includes('Denied')
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                  }`}>
                    {item.result}
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  <button
                    onClick={() => setSelectedAuditItem(item)}
                    className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-300 transition-colors"
                    title="Inspect Audit Event"
                  >
                    <Eye className="w-3.5 h-3.5 text-blue-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Audit Detail Modal */}
      {selectedAuditItem && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2 font-mono-tech">
                <FileText className="w-4 h-4 text-blue-400" />
                Audit Record {selectedAuditItem.id}
              </h3>
              <button onClick={() => setSelectedAuditItem(null)} className="text-slate-400 hover:text-slate-200">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 space-y-1 font-mono-tech">
                <span className="text-[10px] text-slate-500 block">ENCRYPTED AUDIT HASH</span>
                <span className="text-slate-300 text-[10px] break-all">sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 rounded bg-zinc-950 border border-zinc-800">
                  <span className="text-[10px] text-slate-500 block">HOST DEVICE</span>
                  <span className="text-slate-200 font-mono-tech">{selectedAuditItem.device}</span>
                </div>
                <div className="p-2.5 rounded bg-zinc-950 border border-zinc-800">
                  <span className="text-[10px] text-slate-500 block">SECURITY EVENTS</span>
                  <span className="text-emerald-400 font-mono-tech">{selectedAuditItem.securityEvents} Alerts</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedAuditItem(null)}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-slate-200 text-xs py-2 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
