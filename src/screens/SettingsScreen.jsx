import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Shield, 
  Smartphone, 
  Monitor, 
  Bell, 
  Lock, 
  Key, 
  QrCode, 
  CheckCircle, 
  Copy, 
  Check, 
  Save,
  Globe
} from 'lucide-react';

export default function SettingsScreen() {
  const [activeTab, setActiveTab] = useState('account'); // 'account' | 'security' | 'mfa' | 'defaults' | 'notifications'
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Title */}
      <div className="border-b border-zinc-800 pb-4">
        <h1 className="text-2xl font-bold text-slate-100 tracking-tight flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-blue-400" />
          <span>System & Workspace Settings</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Configure security defaults, multi-factor authentication, host agent registration, and notification hooks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Tabs */}
        <div className="lg:col-span-3 space-y-1">
          <button
            onClick={() => setActiveTab('account')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'account' ? 'bg-zinc-800 text-slate-100 border border-zinc-700' : 'text-slate-400 hover:bg-zinc-900 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4 text-blue-400" />
            <span>Account Profile</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'security' ? 'bg-zinc-800 text-slate-100 border border-zinc-700' : 'text-slate-400 hover:bg-zinc-900 hover:text-slate-200'
            }`}
          >
            <Shield className="w-4 h-4 text-blue-400" />
            <span>Security & Sessions</span>
          </button>

          <button
            onClick={() => setActiveTab('mfa')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'mfa' ? 'bg-zinc-800 text-slate-100 border border-zinc-700' : 'text-slate-400 hover:bg-zinc-900 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-4 h-4 text-blue-400" />
            <span>MFA Authentication</span>
          </button>

          <button
            onClick={() => setActiveTab('defaults')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'defaults' ? 'bg-zinc-800 text-slate-100 border border-zinc-700' : 'text-slate-400 hover:bg-zinc-900 hover:text-slate-200'
            }`}
          >
            <Key className="w-4 h-4 text-blue-400" />
            <span>Session Defaults</span>
          </button>

          <button
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'notifications' ? 'bg-zinc-800 text-slate-100 border border-zinc-700' : 'text-slate-400 hover:bg-zinc-900 hover:text-slate-200'
            }`}
          >
            <Bell className="w-4 h-4 text-blue-400" />
            <span>Notifications</span>
          </button>
        </div>

        {/* Right Tab Content */}
        <div className="lg:col-span-9">
          <form onSubmit={handleSave} className="p-6 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-6 shadow-xl">
            {savedSuccess && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-2 text-xs text-emerald-400 animate-fadeIn">
                <CheckCircle className="w-4 h-4" />
                <span>Settings saved successfully!</span>
              </div>
            )}

            {/* TAB 1: Account */}
            {activeTab === 'account' && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-100 border-b border-zinc-800 pb-2">
                  Account Profile
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-medium">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Alex Developer"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-slate-100 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-medium">Work Email</label>
                    <input
                      type="email"
                      defaultValue="alex.dev@remotex.io"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-slate-100 focus:border-blue-500 focus:outline-none font-mono-tech"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="text-slate-300 font-medium">Timezone Preference</label>
                  <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-slate-100 focus:border-blue-500 focus:outline-none font-mono-tech">
                    <option>America/Los_Angeles (PST - UTC-8)</option>
                    <option>America/New_York (EST - UTC-5)</option>
                    <option>Europe/London (GMT +0)</option>
                    <option>Asia/Tokyo (JST +9)</option>
                  </select>
                </div>
              </div>
            )}

            {/* TAB 2: Security & MFA */}
            {activeTab === 'mfa' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <h3 className="text-sm font-semibold text-slate-100">Multi-Factor Security (TOTP)</h3>
                  <span className="text-xs text-emerald-400 font-mono-tech flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Enforced by Organization
                  </span>
                </div>

                <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl flex flex-col sm:flex-row items-center gap-6">
                  {/* Simulated QR Code Box */}
                  <div className="w-32 h-32 bg-white rounded-lg p-2 flex flex-col justify-center items-center shrink-0 border border-zinc-700">
                    <div className="w-28 h-28 bg-zinc-950 rounded flex items-center justify-center text-white">
                      <QrCode className="w-20 h-20 text-slate-100" />
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <h4 className="text-slate-100 font-semibold">1Password / Google Authenticator Key</h4>
                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      Scan the QR code with your authenticator application or manually input the secret seed key below.
                    </p>
                    <div className="p-2 bg-zinc-900 rounded border border-zinc-800 font-mono-tech text-blue-300 text-[11px] flex justify-between items-center">
                      <span>JBSWY3DPEHPK3PXP</span>
                      <button 
                        type="button"
                        onClick={() => { setCopiedCode(true); setTimeout(() => setCopiedCode(false), 2000); }} 
                        className="text-slate-400 hover:text-slate-200"
                      >
                        {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Session Defaults */}
            {activeTab === 'defaults' && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-100 border-b border-zinc-800 pb-2">
                  Session Policy Defaults
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-medium">Default Session Access Mode</label>
                    <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-slate-100 focus:border-blue-500 focus:outline-none">
                      <option>Option A: Approval Required (Recommended)</option>
                      <option>Option B: Password Protected</option>
                      <option>Option C: Open Link Access</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-medium">Default Session Expiration</label>
                    <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-slate-100 focus:border-blue-500 focus:outline-none font-mono-tech">
                      <option>1 Hour (Default)</option>
                      <option>15 Minutes</option>
                      <option>4 Hours</option>
                      <option>24 Hours (Max Policy Limit)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Notifications */}
            {activeTab === 'notifications' && (
              <div className="space-y-4 text-xs">
                <h3 className="text-sm font-semibold text-slate-100 border-b border-zinc-800 pb-2">
                  Alert Hooks & Notifications
                </h3>

                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                    <span className="text-slate-200">Email alert on new connection request</span>
                    <input type="checkbox" defaultChecked className="rounded border-zinc-700 bg-zinc-900 text-blue-600" />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                    <span className="text-slate-200">Slack Webhook notification on session revocation</span>
                    <input type="checkbox" defaultChecked className="rounded border-zinc-700 bg-zinc-900 text-blue-600" />
                  </label>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="pt-4 border-t border-zinc-800 flex justify-end">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-5 py-2.5 rounded-lg transition-colors flex items-center gap-2 shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>Save Settings</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
