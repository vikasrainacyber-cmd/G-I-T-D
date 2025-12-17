import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AnalysisConsole } from './components/AnalysisConsole';
import { ChaosLab } from './components/ChaosLab';
import { LiveMonitor } from './components/LiveMonitor';
import { DebriefDeck } from './components/DebriefDeck';
import { PersonaMonitor } from './components/PersonaMonitor';
import { WifiOff } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOffline, setIsOffline] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'analysis':
        return <AnalysisConsole isOffline={isOffline} />;
      case 'persona':
        return <PersonaMonitor />;
      case 'chaos':
        return <ChaosLab />; 
      case 'monitor':
        return <LiveMonitor />;
      case 'debrief':
        return <DebriefDeck />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} isOffline={isOffline} setIsOffline={setIsOffline} />
      
      <main className="ml-64 p-8 min-h-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-100 relative">
        {isOffline && (
          <div className="absolute top-0 left-0 w-full h-1 bg-amber-500/50 z-50"></div>
        )}
        
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
              {activeTab === 'dashboard' && 'Security Overview'}
              {activeTab === 'analysis' && 'Threat Detective'}
              {activeTab === 'persona' && 'Persona Identities'}
              {activeTab === 'chaos' && 'Chaos Injection'}
              {activeTab === 'monitor' && 'Live Sentinel Feed'}
              {activeTab === 'debrief' && 'Project Lessons Learnt'}
              {isOffline && <span className="text-xs px-2 py-1 bg-amber-900/30 text-amber-400 border border-amber-500/30 rounded font-mono font-normal">OFFLINE</span>}
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              {activeTab === 'dashboard' && 'Real-time monitoring of behavioral anomalies and insider risks.'}
              {activeTab === 'analysis' && 'Deep-dive linguistic and behavioral analysis powered by ' + (isOffline ? 'Local Heuristics.' : 'Gemini.')}
              {activeTab === 'persona' && 'Track persistent behavioral archetypes and identity masquerading.'}
              {activeTab === 'chaos' && 'Simulate adversarial attacks to validate detection protocols.'}
              {activeTab === 'monitor' && 'Stream of user activities and real-time risk scoring.'}
              {activeTab === 'debrief' && 'Executive summary and key architectural takeaways.'}
            </p>
          </div>
          <div className="flex items-center gap-3">
             <div className={`h-2 w-2 rounded-full animate-pulse ${isOffline ? 'bg-amber-500' : 'bg-green-500'}`}></div>
             <span className="text-xs font-mono text-slate-500">{isOffline ? 'AIR-GAPPED' : 'SYSTEM SECURE'}</span>
          </div>
        </header>

        <div className="animate-in fade-in duration-500">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}