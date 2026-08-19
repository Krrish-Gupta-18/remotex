import React, { useState } from 'react';
import { 
  Shield, 
  Zap, 
  Lock, 
  Globe, 
  Terminal, 
  ArrowRight, 
  CheckCircle, 
  Key, 
  UserCheck, 
  Wifi, 
  Monitor, 
  Layers, 
  Activity,
  Cpu,
  Download,
  Copy,
  Check
} from 'lucide-react';
import Tooltip from '../components/Tooltip';

export default function LandingScreen({ setCurrentScreen }) {
  const [activeTab, setActiveTab] = useState('webrtc');
  const [copiedLink, setCopiedLink] = useState(false);

  const copyDemoLink = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-slate-100 selection:bg-blue-500/30">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Subtle grid background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#181820_1px,transparent_1px),linear-gradient(to_bottom,#181820_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

        <div className="relative text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700/80 text-xs text-slate-300 font-mono-tech shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>RemoteX Infrastructure Release v2.4</span>
            <span className="text-zinc-600">|</span>
            <span className="text-blue-400">Zero Viewer Client Required</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-100 leading-tight">
            Remote access. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-300 to-slate-400">
              Direct from your browser.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">
            Securely connect to, manage, and troubleshoot remote computers instantly using high-performance <Tooltip term="webrtc"><span className="underline decoration-slate-600 underline-offset-4 font-medium text-slate-200">WebRTC peer-to-peer streams</span></Tooltip>. No thick clients or viewer app downloads required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setCurrentScreen('create-session')}
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 group"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setCurrentScreen('remote-viewer')}
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-slate-200 font-medium text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Monitor className="w-4 h-4 text-blue-400" />
              <span>Launch Live Viewer Demo</span>
            </button>
          </div>

          {/* Trust points */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>256-Bit AES-GCM Encrypted</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Zero-Knowledge Architecture</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Granular Ephemeral Permissions</span>
            </div>
          </div>
        </div>

        {/* Visual representation of browser controlling remote computer */}
        <div className="mt-14 relative max-w-5xl mx-auto">
          <div className="rounded-xl border border-zinc-700/80 bg-zinc-950/90 shadow-2xl overflow-hidden">
            {/* Browser Chrome Header */}
            <div className="bg-zinc-900 px-4 py-3 border-b border-zinc-800 flex items-center justify-between gap-4 text-xs font-mono-tech">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                <span className="text-zinc-600 ml-2">|</span>
                <span className="text-slate-400 text-[11px] hidden sm:inline">RemoteX Browser Viewer v2.4</span>
              </div>
              
              {/* Simulated Browser URL bar */}
              <div className="flex-1 max-w-md bg-zinc-950 border border-zinc-800 rounded-md px-3 py-1 flex items-center justify-between text-slate-300 text-[11px]">
                <div className="flex items-center gap-2 truncate">
                  <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span className="text-slate-200 truncate">https://remotex.io/s/sess_9f83a21b-dev-workstation</span>
                </div>
                <button onClick={copyDemoLink} className="text-slate-400 hover:text-slate-200 shrink-0">
                  {copiedLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold border border-emerald-500/30">
                  P2P DIRECT
                </span>
                <span className="text-slate-400 text-[11px] hidden md:inline">14 ms</span>
              </div>
            </div>

            {/* Simulated Desktop Workspace Inside Browser */}
            <div className="relative aspect-[16/9] bg-[#0c0c12] p-4 sm:p-6 flex flex-col justify-between overflow-hidden group">
              {/* Background Terminal & Code Canvas */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full">
                {/* Left Panel: Simulated Terminal */}
                <div className="md:col-span-7 bg-zinc-900/90 border border-zinc-800 rounded-lg p-3 font-mono-tech text-xs text-slate-300 space-y-2 overflow-hidden shadow-inner">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-zinc-800 pb-2">
                    <span className="flex items-center gap-1.5 text-slate-200">
                      <Terminal className="w-3.5 h-3.5 text-blue-400" />
                      ubuntu@dev-workstation-01: ~
                    </span>
                    <span className="text-slate-400">bash 5.2</span>
                  </div>
                  <div className="space-y-1 text-[11px]">
                    <p className="text-slate-400">$ remotex-host --status</p>
                    <p className="text-emerald-400">[OK] Host Agent Running (PID 4821)</p>
                    <p className="text-slate-400">$ remotex-session inspect sess_9f83a21b</p>
                    <p className="text-slate-300">↳ Mode: <span className="text-blue-400">Approval Required</span></p>
                    <p className="text-slate-300">↳ Active Viewer: <span className="text-slate-100">alex.dev@remotex.io</span></p>
                    <p className="text-slate-300">↳ WebRTC Cipher: <span className="text-emerald-400">AES_256_GCM (STUN Direct)</span></p>
                    <p className="text-amber-400">$ tail -n 3 /var/log/remotex/audit.log</p>
                    <p className="text-slate-400">[20:41:02] Remote mouse control Granted by Host</p>
                    <p className="text-slate-400">[20:41:15] WebRTC Peer Connection Established</p>
                    <div className="flex items-center gap-1 text-blue-400 pt-1">
                      <span>$</span>
                      <span className="w-2 h-4 bg-blue-400 inline-block animate-pulse"></span>
                    </div>
                  </div>
                </div>

                {/* Right Panel: Simulated System Metrics & Remote Controls */}
                <div className="hidden md:flex md:col-span-5 flex-col justify-between space-y-3">
                  <div className="bg-zinc-900/90 border border-zinc-800 rounded-lg p-3 text-xs space-y-3">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                      <span className="font-semibold text-slate-200">Host Hardware Stats</span>
                      <span className="text-[10px] text-emerald-400 font-mono-tech">ONLINE</span>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                          <span>CPU (AMD EPYC 7763)</span>
                          <span className="text-slate-200 font-mono-tech">14%</span>
                        </div>
                        <div className="w-full bg-zinc-800 rounded-full h-1.5">
                          <div className="bg-blue-500 h-1.5 rounded-full w-[14%]"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                          <span>RAM (DDR4 32GB)</span>
                          <span className="text-slate-200 font-mono-tech">6.2 GB / 32 GB</span>
                        </div>
                        <div className="w-full bg-zinc-800 rounded-full h-1.5">
                          <div className="bg-emerald-500 h-1.5 rounded-full w-[19%]"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-950/20 border border-blue-500/30 rounded-lg p-3 text-xs">
                    <div className="flex items-center gap-2 text-blue-300 font-medium mb-1">
                      <Shield className="w-3.5 h-3.5" />
                      <span>Granular Access Enforcement</span>
                    </div>
                    <p className="text-slate-400 text-[11px]">
                      Mouse control enabled. Clipboard sync active. Host approval policy enforced.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Viewer Action Strip */}
              <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setCurrentScreen('remote-viewer')}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-3 py-1.5 rounded-md flex items-center gap-1.5 text-xs transition-colors"
                  >
                    <span>Launch Fullscreen Viewer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-slate-400 text-[11px] hidden sm:inline">Click to test real-time WebRTC desktop simulation</span>
                </div>
                <div className="flex items-center gap-4 text-slate-400 text-[11px] font-mono-tech">
                  <span>FPS: 60</span>
                  <span>Latency: 14ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-16 border-t border-zinc-800/80 bg-zinc-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
              Engineered for Speed, Built for Security
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Everything required to manage remote infrastructure without compromising on enterprise access controls.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-3">
              <div className="w-9 h-9 rounded-lg bg-blue-600/10 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-100">Browser-Based Access</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                No viewer client installations, executable downloads, or plugin management. Connect from Chrome, Firefox, Safari, or Edge instantly.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-600/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-100">WebRTC Ultra-Low Latency</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Direct peer-to-peer data channels with hardware-accelerated video codecs achieve sub-30ms latency for seamless desktop interaction.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-3">
              <div className="w-9 h-9 rounded-lg bg-amber-600/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                <Key className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-100">Temporary Ephemeral Sessions</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sessions auto-expire based on strict time boundaries. No persistent backdoor keys or lingering connection authorizations.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-3">
              <div className="w-9 h-9 rounded-lg bg-purple-600/10 border border-purple-500/30 text-purple-400 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-100">Granular Permission Matrix</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Toggle mouse control, keyboard input, clipboard sync, and file transfer on a per-session basis with real-time host revocation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Architecture Section */}
      <section className="py-16 border-t border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono-tech">
                <Lock className="w-3.5 h-3.5" />
                <span>Zero-Trust Architecture</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
                Security at every layer of the remote connection.
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                RemoteX ensures that your infrastructure remains isolated. Session keys are derived ephemerally, and media payloads are encrypted end-to-end between host agent and browser.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-slate-200">AES-256-GCM Direct Media Encryption</h4>
                    <p className="text-xs text-slate-400">All WebRTC Datachannels and video frames are encrypted end-to-end.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-slate-200">Explicit Host Approval Required</h4>
                    <p className="text-xs text-slate-400">Host users must approve incoming connections before frame delivery begins.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-slate-200">Full Audit Log Compliance</h4>
                    <p className="text-xs text-slate-400">Every keypress event, file transfer, and connection attempt is audited.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Workflow Diagram */}
            <div className="lg:col-span-7 bg-zinc-900/70 border border-zinc-800 rounded-xl p-6 shadow-xl space-y-6">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono-tech border-b border-zinc-800 pb-3">
                Connection Workflow Cycle
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 relative">
                <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-2 text-center">
                  <div className="w-7 h-7 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold text-xs mx-auto">1</div>
                  <h5 className="text-xs font-medium text-slate-200">Create Session</h5>
                  <p className="text-[10px] text-slate-400">Select host, set mode & access policy</p>
                </div>

                <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-2 text-center">
                  <div className="w-7 h-7 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold text-xs mx-auto">2</div>
                  <h5 className="text-xs font-medium text-slate-200">Share Link</h5>
                  <p className="text-[10px] text-slate-400">Send secure ephemeral token link</p>
                </div>

                <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-2 text-center">
                  <div className="w-7 h-7 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/40 flex items-center justify-center font-bold text-xs mx-auto">3</div>
                  <h5 className="text-xs font-medium text-slate-200">Authenticate</h5>
                  <p className="text-[10px] text-slate-400">Host approval or password verification</p>
                </div>

                <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-2 text-center">
                  <div className="w-7 h-7 rounded-full bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold text-xs mx-auto">4</div>
                  <h5 className="text-xs font-medium text-slate-200">Connect</h5>
                  <p className="text-[10px] text-slate-400">P2P low-latency WebRTC desktop stream</p>
                </div>
              </div>

              <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Ready to test the session flow?</span>
                </span>
                <button
                  onClick={() => setCurrentScreen('create-session')}
                  className="text-blue-400 hover:text-blue-300 font-medium underline underline-offset-4"
                >
                  Configure New Session →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 bg-zinc-950 py-10 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="font-mono-tech text-slate-200 font-semibold">RemoteX Infrastructure</span>
            <span className="text-zinc-600">|</span>
            <span className="text-slate-400">© 2026 RemoteX Inc. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentScreen('landing')} className="hover:text-slate-200">Documentation</button>
            <button onClick={() => setCurrentScreen('settings')} className="hover:text-slate-200">Security Specs</button>
            <button onClick={() => setCurrentScreen('session-history')} className="hover:text-slate-200">Audit Compliance</button>
            <span className="flex items-center gap-1.5 text-emerald-400 font-mono-tech">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              All Systems Operational
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
