import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import EmergencyAccessBanner from './components/EmergencyAccessBanner';
import EmergencyAccessModal from './screens/EmergencyAccessModal';

// Screens
import LandingScreen from './screens/LandingScreen';
import AuthScreen from './screens/AuthScreen';
import DashboardScreen from './screens/DashboardScreen';
import CreateSessionScreen from './screens/CreateSessionScreen';
import SessionCreatedScreen from './screens/SessionCreatedScreen';
import HostApprovalScreen from './screens/HostApprovalScreen';
import RemoteViewerScreen from './screens/RemoteViewerScreen';
import DevicesScreen from './screens/DevicesScreen';
import SessionHistoryScreen from './screens/SessionHistoryScreen';
import SettingsScreen from './screens/SettingsScreen';
import { MOCK_DEVICES } from './mockData';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [selectedDevice, setSelectedDevice] = useState(MOCK_DEVICES[0]);
  const [createdSessionData, setCreatedSessionData] = useState(null);

  // Emergency Direct Access Global State
  const [directAccessActive, setDirectAccessActive] = useState(false);
  const [directAccessSeconds, setDirectAccessSeconds] = useState(0);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);

  // Countdown timer for Emergency Direct Access Mode
  useEffect(() => {
    if (!directAccessActive) return;
    const timer = setInterval(() => {
      setDirectAccessSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setDirectAccessActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [directAccessActive]);

  const formatTimeLeft = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const enableDirectAccess = (minutes) => {
    setDirectAccessSeconds(minutes * 60);
    setDirectAccessActive(true);
  };

  const disableDirectAccess = () => {
    setDirectAccessActive(false);
    setDirectAccessSeconds(0);
  };

  const showSidebar = ['dashboard', 'devices', 'session-history', 'settings'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-[#09090b] text-slate-100 flex flex-col font-sans selection:bg-blue-500/30">
      {/* Active Emergency Access Warning Banner */}
      <EmergencyAccessBanner
        directAccessActive={directAccessActive}
        directAccessTimeLeft={formatTimeLeft(directAccessSeconds)}
        onDisableDirectAccess={disableDirectAccess}
      />

      {/* Global Navigation Header */}
      <Navbar
        currentScreen={currentScreen}
        setCurrentScreen={setCurrentScreen}
        directAccessActive={directAccessActive}
        directAccessTimeLeft={formatTimeLeft(directAccessSeconds)}
        onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
      />

      {/* Main View Area */}
      <div className="flex-1 flex">
        {/* Sidebar for App Dashboard views */}
        {showSidebar && (
          <Sidebar
            currentScreen={currentScreen}
            setCurrentScreen={setCurrentScreen}
            onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
          />
        )}

        {/* Dynamic Screen Container */}
        <main className="flex-1 overflow-x-hidden">
          {currentScreen === 'landing' && (
            <LandingScreen setCurrentScreen={setCurrentScreen} />
          )}

          {currentScreen === 'auth' && (
            <AuthScreen setCurrentScreen={setCurrentScreen} />
          )}

          {currentScreen === 'dashboard' && (
            <DashboardScreen
              setCurrentScreen={setCurrentScreen}
              setSelectedDevice={setSelectedDevice}
            />
          )}

          {currentScreen === 'create-session' && (
            <CreateSessionScreen
              setCurrentScreen={setCurrentScreen}
              setCreatedSessionData={setCreatedSessionData}
            />
          )}

          {currentScreen === 'session-created' && (
            <SessionCreatedScreen
              createdSessionData={createdSessionData}
              setCurrentScreen={setCurrentScreen}
            />
          )}

          {currentScreen === 'host-approval' && (
            <HostApprovalScreen setCurrentScreen={setCurrentScreen} />
          )}

          {(currentScreen === 'remote-viewer' || currentScreen === 'security-panel') && (
            <RemoteViewerScreen
              setCurrentScreen={setCurrentScreen}
              selectedDevice={selectedDevice}
            />
          )}

          {currentScreen === 'devices' && (
            <DevicesScreen
              setCurrentScreen={setCurrentScreen}
              setSelectedDevice={setSelectedDevice}
            />
          )}

          {currentScreen === 'session-history' && (
            <SessionHistoryScreen />
          )}

          {currentScreen === 'settings' && (
            <SettingsScreen />
          )}

          {currentScreen === 'emergency-access' && (
            <div className="p-8 max-w-4xl mx-auto text-center space-y-4">
              <h2 className="text-2xl font-bold text-slate-100">Emergency Direct Access Control</h2>
              <p className="text-xs text-slate-400">Trigger temporary host approval bypass mode with mandatory verification.</p>
              <button
                onClick={() => setIsEmergencyModalOpen(true)}
                className="bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs px-6 py-3 rounded-lg shadow-lg"
              >
                Open Emergency Bypass Modal
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Emergency Access Modal Popup */}
      <EmergencyAccessModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
        directAccessActive={directAccessActive}
        onEnableDirectAccess={enableDirectAccess}
        onDisableDirectAccess={disableDirectAccess}
      />
    </div>
  );
}
