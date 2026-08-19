export const MOCK_DEVICES = [
  {
    id: 'dev-01',
    name: 'dev-workstation-01',
    os: 'Ubuntu 24.04 LTS',
    osType: 'linux',
    status: 'online',
    ip: '192.168.1.104',
    agentVersion: 'v2.4.1 (Latest)',
    lastSeen: 'Just now',
    activeSessions: 1,
    securityPosture: 'Strict (Approval Required)',
    location: 'San Francisco, US',
    cpuUsage: '14%',
    ramUsage: '6.2 / 32 GB'
  },
  {
    id: 'prod-01',
    name: 'prod-bastion-mac',
    os: 'macOS Sequoia 15.1',
    osType: 'mac',
    status: 'online',
    ip: '10.0.4.12',
    agentVersion: 'v2.4.1 (Latest)',
    lastSeen: '2 mins ago',
    activeSessions: 0,
    securityPosture: 'Strict (Approval Required)',
    location: 'Oregon AWS (us-west-2)',
    cpuUsage: '4%',
    ramUsage: '12.1 / 64 GB'
  },
  {
    id: 'win-build-02',
    name: 'win-build-host-02',
    os: 'Windows 11 Enterprise',
    osType: 'windows',
    status: 'idle',
    ip: '192.168.1.188',
    agentVersion: 'v2.3.9 (Update Ready)',
    lastSeen: '18 mins ago',
    activeSessions: 0,
    securityPosture: 'Password Access',
    location: 'Frankfurt, DE',
    cpuUsage: '2%',
    ramUsage: '8.0 / 16 GB'
  },
  {
    id: 'edge-gateway-04',
    name: 'edge-gateway-04',
    os: 'Debian 12 Bookworm',
    osType: 'linux',
    status: 'offline',
    ip: '172.16.0.45',
    agentVersion: 'v2.4.0',
    lastSeen: '3 days ago',
    activeSessions: 0,
    securityPosture: 'Strict (Approval Required)',
    location: 'Tokyo, JP',
    cpuUsage: '0%',
    ramUsage: '0 / 8 GB'
  }
];

export const MOCK_SESSION_HISTORY = [
  {
    id: 'sess-8921a',
    timestamp: '2026-08-19 19:45:12',
    device: 'dev-workstation-01',
    viewer: 'alex.dev@remotex.io',
    viewerIp: '198.51.100.42',
    duration: '42m 15s',
    accessMode: 'Approval Required',
    connectionType: 'P2P Direct (STUN)',
    result: 'Success',
    securityEvents: 0
  },
  {
    id: 'sess-8910f',
    timestamp: '2026-08-19 14:12:00',
    device: 'prod-bastion-mac',
    viewer: 'sarah.sec@remotex.io',
    viewerIp: '203.0.113.19',
    duration: '12m 04s',
    accessMode: 'Password Access',
    connectionType: 'TURN Relay',
    result: 'Success',
    securityEvents: 1
  },
  {
    id: 'sess-8894c',
    timestamp: '2026-08-18 22:05:30',
    device: 'win-build-host-02',
    viewer: 'unknown-requester@external.org',
    viewerIp: '198.51.100.99',
    duration: '0s',
    accessMode: 'Approval Required',
    connectionType: 'P2P Direct',
    result: 'Denied by Host',
    securityEvents: 2
  },
  {
    id: 'sess-8871b',
    timestamp: '2026-08-18 11:30:15',
    device: 'dev-workstation-01',
    viewer: 'alex.dev@remotex.io',
    viewerIp: '198.51.100.42',
    duration: '1h 00m 00s',
    accessMode: 'Approval Required',
    connectionType: 'P2P Direct (STUN)',
    result: 'Expired',
    securityEvents: 0
  }
];
