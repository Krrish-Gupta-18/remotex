import React from 'react';
import { AlertTriangle, Clock, XCircle, ShieldAlert } from 'lucide-react';

export default function EmergencyAccessBanner({ 
  directAccessActive, 
  directAccessTimeLeft, 
  onDisableDirectAccess 
}) {
  if (!directAccessActive) return null;

  return (
    <div className="bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 border-b border-amber-500/50 text-amber-200 px-4 py-2 text-xs z-30 flex items-center justify-between gap-4 shadow-lg animate-pulse-subtle">
      <div className="flex items-center gap-3">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
        <span className="font-semibold text-slate-100 flex items-center gap-2">
          EMERGENCY DIRECT ACCESS ACTIVE:
          <span className="font-normal text-amber-200/90 hidden sm:inline">
            Host approval temporarily bypassed. Ephemeral tokens and permissions remain enforced.
          </span>
        </span>
      </div>

      <div className="flex items-center gap-4 shrink-0 font-mono-tech">
        <div className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded border border-amber-500/30">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-amber-300 font-bold">{directAccessTimeLeft}</span>
        </div>

        <button
          onClick={onDisableDirectAccess}
          className="bg-amber-400 hover:bg-amber-300 text-black font-bold px-3 py-1 rounded transition-colors text-[11px] flex items-center gap-1"
        >
          <XCircle className="w-3.5 h-3.5" />
          <span>Disable Now</span>
        </button>
      </div>
    </div>
  );
}
