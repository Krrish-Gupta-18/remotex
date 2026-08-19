import React, { useState } from 'react';
import { HelpCircle, Info } from 'lucide-react';

export const TOOLTIP_DEFINITIONS = {
  webrtc: {
    title: 'WebRTC (Web Real-Time Communication)',
    text: 'A peer-to-peer browser technology allowing ultra-low latency audio, video, and data streaming directly between browser and host host without intermediary servers.'
  },
  turn: {
    title: 'TURN Relay Server',
    text: 'Traversal Using Relays around NAT. Used as a fallback security relay when strict corporate firewalls block direct P2P connections.'
  },
  direct: {
    title: 'P2P Direct Connection',
    text: 'Encrypted end-to-end connection established directly between viewer browser and host machine without passing media payload through cloud relays.'
  },
  expiration: {
    title: 'Session Expiration',
    text: 'Ephemeral security key lifecycle. Once expired, session tokens are cryptographically invalidated and active WebRTC peer connections close automatically.'
  },
  directAccess: {
    title: 'Emergency Direct Access',
    text: 'Temporary administrative bypass for unattended hosts. Keeps password, MFA, and access rules active while removing manual host acceptance.'
  }
};

export default function Tooltip({ term, children, position = 'top' }) {
  const [visible, setVisible] = useState(false);
  const def = TOOLTIP_DEFINITIONS[term];

  if (!def && !children) return null;

  return (
    <span className="relative inline-flex items-center group cursor-help">
      <span 
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-200 transition-colors"
      >
        {children || <HelpCircle className="w-3.5 h-3.5 text-slate-500 hover:text-slate-300" />}
      </span>

      {visible && def && (
        <div className={`absolute z-50 w-64 p-3 bg-zinc-900 border border-zinc-700 text-xs text-slate-200 rounded-lg shadow-xl pointer-events-none transition-all duration-150 ${
          position === 'top' ? 'bottom-full mb-2 left-1/2 -translate-x-1/2' : 'top-full mt-2 left-1/2 -translate-x-1/2'
        }`}>
          <div className="font-semibold text-slate-100 flex items-center gap-1.5 mb-1 text-xs border-b border-zinc-800 pb-1">
            <Info className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            {def.title}
          </div>
          <p className="text-slate-400 leading-relaxed font-normal">{def.text}</p>
        </div>
      )}
    </span>
  );
}
