import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { MapArea } from './components/MapArea';
import { RightPanel } from './components/RightPanel';
import { Timeline } from './components/Timeline';
import { AIAssistant } from './components/AIAssistant';

type Role = 'law-enforcement' | 'dot' | 'logistics';
type TimeState = 'now' | '+15' | '+30' | '+60';

export default function App() {
  const [role, setRole] = useState<Role>('law-enforcement');
  const [time, setTime] = useState<TimeState>('now');

  return (
    <div className="w-screen h-screen bg-[#0E1116] flex flex-col overflow-hidden">
      {/* Top Bar */}
      <TopBar
        role={role}
        time={time}
        onRoleChange={setRole}
        onTimeChange={setTime}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Map Area */}
        <div className="flex-1 relative z-10">
          <MapArea role={role} time={time} />
        </div>

        {/* Right Panel */}
        <RightPanel role={role} time={time} />
      </div>

      {/* Bottom Timeline */}
      <Timeline role={role} time={time} />

      {/* AI Assistant */}
      <AIAssistant role={role} time={time} />
    </div>
  );
}