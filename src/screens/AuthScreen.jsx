import React, { useState } from 'react';
import { 
  Shield, 
  Lock, 
  Mail, 
  Key, 
  ArrowRight, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  Smartphone,
  Globe,
  RefreshCw
} from 'lucide-react';

export default function AuthScreen({ setCurrentScreen }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [step, setStep] = useState('credentials'); // 'credentials' | 'mfa'
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [email, setEmail] = useState('admin@remotex.io');
  const [password, setPassword] = useState('••••••••••••');
  const [mfaCode, setMfaCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      if (email.includes('error')) {
        setErrorMsg('Invalid email or password. Please verify your credentials.');
        return;
      }
      if (step === 'credentials') {
        // Trigger MFA requirement step
        setStep('mfa');
      } else {
        // Complete authentication -> go to dashboard
        setCurrentScreen('dashboard');
      }
    }, 1000);
  };

  const triggerStateError = () => {
    setErrorMsg('Rate limit exceeded: 3 failed login attempts. Please wait 60 seconds or use MFA fallback.');
  };

  return (
    <div className="min-h-[calc(100vh-57px)] bg-[#09090b] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Brand header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-700 text-blue-400 mb-2 shadow-lg">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-100 tracking-tight">
            {step === 'mfa' 
              ? 'Multi-Factor Authentication' 
              : isSignUp 
                ? 'Create RemoteX Account' 
                : 'Sign in to RemoteX Console'}
          </h2>
          <p className="text-xs text-slate-400">
            {step === 'mfa'
              ? 'Enter the 6-digit TOTP security code from your authenticator app'
              : 'Zero-trust infrastructure & web desktop management'}
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 shadow-2xl space-y-5">
          {/* Mode Switcher Tabs */}
          {step === 'credentials' && (
            <div className="grid grid-cols-2 bg-zinc-950 p-1 rounded-lg border border-zinc-800 text-xs font-medium">
              <button
                type="button"
                onClick={() => { setIsSignUp(false); setErrorMsg(''); }}
                className={`py-1.5 rounded-md transition-colors ${!isSignUp ? 'bg-zinc-800 text-slate-100 shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setIsSignUp(true); setErrorMsg(''); }}
                className={`py-1.5 rounded-md transition-colors ${isSignUp ? 'bg-zinc-800 text-slate-100 shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Interactive Error State Alert */}
          {errorMsg && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-lg flex items-start gap-2.5 text-xs text-rose-300 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <span>{errorMsg}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 'credentials' ? (
              <>
                {/* Email input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300 flex justify-between">
                    <span>Work Email</span>
                    <span className="text-[10px] text-slate-500 font-mono-tech">SAML / SSO Ready</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex.dev@organization.com"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-zinc-600 focus:outline-none focus:border-blue-500 transition-colors font-mono-tech"
                    />
                  </div>
                </div>

                {/* Password input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-medium text-slate-300">Password</label>
                    {!isSignUp && (
                      <button 
                        type="button"
                        onClick={() => setErrorMsg('Password reset token sent to your registered email.')} 
                        className="text-blue-400 hover:text-blue-300 text-[11px]"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-zinc-600 focus:outline-none focus:border-blue-500 transition-colors font-mono-tech"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-medium py-2.5 rounded-lg transition-all shadow-md flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Authenticating Handshake...</span>
                    </>
                  ) : (
                    <>
                      <span>{isSignUp ? 'Create Workspace Account' : 'Continue to Dashboard'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </>
            ) : (
              /* MFA Step */
              <div className="space-y-4">
                <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg text-center space-y-2">
                  <Smartphone className="w-6 h-6 text-blue-400 mx-auto" />
                  <p className="text-xs text-slate-300 font-medium">Authenticator App Verification</p>
                  <p className="text-[11px] text-slate-400">Open Google Authenticator, 1Password, or YubiKey</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">6-Digit Code</label>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    placeholder="849 201"
                    className="w-full text-center tracking-widest text-base font-mono-tech bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep('credentials')}
                    className="w-1/3 bg-zinc-800 hover:bg-zinc-700 text-slate-300 text-xs py-2.5 rounded-lg transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-2/3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium py-2.5 rounded-lg transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verifying TOTP...</span>
                      </>
                    ) : (
                      <>
                        <span>Verify & Connect</span>
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>

          {/* Social SSO Option */}
          {step === 'credentials' && (
            <div className="space-y-4 pt-2 border-t border-zinc-800/80">
              <div className="relative text-center">
                <span className="bg-zinc-900 px-2 text-[10px] uppercase text-slate-400 font-mono-tech relative z-10">
                  Or authenticate with
                </span>
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-zinc-800"></div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => {
                    setLoading(false);
                    setCurrentScreen('dashboard');
                  }, 800);
                }}
                className="w-full bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-slate-200 text-xs font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Globe className="w-4 h-4 text-blue-400" />
                <span>Continue with Google Workspace / Okta SSO</span>
              </button>
            </div>
          )}

          {/* Interactive State Simulator bar */}
          <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-slate-400">
            <span className="text-[10px] text-slate-400 font-mono-tech">Test States:</span>
            <div className="flex items-center gap-2">
              <button 
                type="button" 
                onClick={triggerStateError}
                className="text-rose-400 hover:underline text-[10px]"
              >
                Simulate Error
              </button>
              <span className="text-zinc-600">•</span>
              <button 
                type="button" 
                onClick={() => setStep('mfa')}
                className="text-blue-400 hover:underline text-[10px]"
              >
                MFA Screen
              </button>
            </div>
          </div>
        </div>

        {/* Security Messaging Footer */}
        <div className="p-3 bg-zinc-950/80 border border-zinc-800/80 rounded-lg text-center space-y-1 text-xs text-slate-400">
          <div className="flex items-center justify-center gap-2 text-slate-300 font-medium">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>256-bit Encrypted Session Handshake</span>
          </div>
          <p className="text-[11px]">Zero viewer installation • Ephemeral P2P WebRTC connection tokens</p>
        </div>
      </div>
    </div>
  );
}
