import React, { useState } from 'react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Clock, 
  Lock, 
  CheckCircle2, 
  X, 
  Shield, 
  ArrowRight,
  UserCheck
} from 'lucide-react';

export default function EmergencyAccessModal({ 
  isOpen, 
  onClose, 
  directAccessActive, 
  onEnableDirectAccess, 
  onDisableDirectAccess 
}) {
  const [selectedDuration, setSelectedDuration] = useState(15); // minutes
  const [passwordVerification, setPasswordVerification] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleEnable = (e) => {
    e.preventDefault();
    if (!passwordVerification) {
      setErrorMsg('Mandatory password re-authentication required.');
      return;
    }
    setErrorMsg('');
    onEnableDirectAccess(selectedDuration);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-amber-500/50 rounded-2xl max-w-lg w-full p-6 space-y-6 shadow-2xl relative overflow-hidden animate-fadeIn">
        
        {/* Top Header */}
        <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100 tracking-tight flex items-center gap-2">
                Emergency Direct Access
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono-tech border border-amber-500/40">
                  BYPASS MODE
                </span>
              </h2>
              <p className="text-xs text-slate-400">Host Approval Bypass Security Controls</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current State Info */}
        {directAccessActive ? (
          <div className="p-4 bg-amber-500/10 border border-amber-500/40 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>DIRECT ACCESS CURRENTLY ACTIVE</span>
            </div>
            <p className="text-xs text-amber-200/90 leading-relaxed">
              Host approval requirement is temporarily bypassed. You can terminate direct access immediately.
            </p>
            <button
              onClick={() => {
                onDisableDirectAccess();
                onClose();
              }}
              className="w-full bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs py-2.5 rounded-lg transition-colors shadow-md"
            >
              Disable Direct Access Now (Return to Strict Policy)
            </button>
          </div>
        ) : (
          <form onSubmit={handleEnable} className="space-y-5">
            {/* Warning Messaging Box */}
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2 text-xs">
              <div className="flex items-center gap-2 font-semibold text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                <span>Security Policy Disclosure</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Direct access temporarily bypasses host approval. Authentication, password requirements, permissions, and session expiration remain strictly enforced.
              </p>
            </div>

            {/* Duration Selector Pills */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-200 flex items-center justify-between">
                <span>Select Bypass Duration</span>
                <span className="text-[10px] text-slate-500 font-mono-tech">Auto-Reverts Upon Expiration</span>
              </label>

              <div className="grid grid-cols-4 gap-2 text-xs font-mono-tech">
                {[5, 15, 30, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setSelectedDuration(mins)}
                    className={`py-2 rounded-lg border transition-colors font-medium ${
                      selectedDuration === mins
                        ? 'bg-amber-500 text-black border-amber-400 font-bold shadow-md'
                        : 'bg-zinc-950 border-zinc-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mins === 60 ? '1 Hour' : `${mins} Mins`}
                  </button>
                ))}
              </div>
            </div>

            {/* Re-authentication Step */}
            <div className="space-y-1.5 text-xs">
              <label className="text-slate-300 font-medium flex justify-between">
                <span>Re-enter Account Password</span>
                <span className="text-[10px] text-rose-400">Required</span>
              </label>
              <input
                type="password"
                required
                value={passwordVerification}
                onChange={(e) => setPasswordVerification(e.target.value)}
                placeholder="Confirm password to enable bypass..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-slate-100 placeholder-zinc-600 focus:border-amber-500 focus:outline-none font-mono-tech"
              />
              {errorMsg && <p className="text-rose-400 text-[11px] mt-1">{errorMsg}</p>}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-1/3 bg-zinc-800 hover:bg-zinc-700 text-slate-300 text-xs py-2.5 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-2/3 bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs py-2.5 rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Enable Emergency Direct Access</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
