type Role = 'law-enforcement' | 'dot' | 'logistics';

interface TimelineProps {
  role: Role;
  time: string;
}

export function Timeline({ role, time }: TimelineProps) {
  // Role-specific event timelines
  const roleEvents: Record<Role, Array<{ time: string; text: string; type: string }>> = {
    'law-enforcement': [
      { time: '14:23', text: 'Unit 47 responded to traffic violation - US-75 Northbound', type: 'info' },
      { time: '14:31', text: 'Incident cleared on Campbell Rd - Scene secured', type: 'success' },
      { time: '14:45', text: 'DUI checkpoint established - Spring Valley & Coit', type: 'warning' },
      { time: '15:02', text: 'High-risk period commencing - Increased patrols', type: 'info' },
      { time: '15:18', text: 'Accident probability elevated - George Bush Turnpike', type: 'warning' },
    ],
    'dot': [
      { time: '14:23', text: 'Signal optimization cycle completed - Renner Rd corridor', type: 'info' },
      { time: '14:31', text: 'Maintenance crew cleared from Campbell Rd', type: 'success' },
      { time: '14:45', text: 'Construction zone active - North Dallas Tollway SB lanes', type: 'warning' },
      { time: '15:02', text: 'Peak commute flow initiated - US-75 monitoring active', type: 'info' },
      { time: '15:18', text: 'Weather advisory: Surface conditions - Belt Line Rd', type: 'warning' },
    ],
    'logistics': [
      { time: '14:23', text: 'Fleet dispatch completed - 47 units en route via US-75', type: 'info' },
      { time: '14:31', text: 'Distribution hub processing normalized - CityLine', type: 'success' },
      { time: '14:45', text: 'Arapaho Rd delay impacts secondary deliveries', type: 'warning' },
      { time: '15:02', text: 'Peak delivery window active - 340 active vehicles', type: 'info' },
      { time: '15:18', text: 'Weather impact: +15min delay - Plano Pkwy corridor', type: 'warning' },
    ]
  };

  const events = roleEvents[role];

  // Role-specific forecast events
  const getForecastEvents = () => {
    if (time === '+30') {
      const thirtyMinForecasts: Record<Role, Array<{ time: string; text: string; type: string }>> = {
        'law-enforcement': [
          { time: '15:48', text: 'Predicted incident spike - CityLine Richardson', type: 'alert' }
        ],
        'dot': [
          { time: '15:48', text: 'Predicted congestion spike - US-75 & PGBT interchange', type: 'alert' }
        ],
        'logistics': [
          { time: '15:48', text: 'Predicted delivery bottleneck - Legacy West corridor', type: 'alert' }
        ]
      };
      return thirtyMinForecasts[role];
    }
    
    if (time === '+60') {
      const sixtyMinForecasts: Record<Role, Array<{ time: string; text: string; type: string }>> = {
        'law-enforcement': [
          { time: '15:48', text: 'Predicted incident spike - CityLine Richardson', type: 'alert' },
          { time: '16:18', text: 'CRITICAL: Multi-incident probability - US-75 corridor', type: 'alert' }
        ],
        'dot': [
          { time: '15:48', text: 'Predicted congestion spike - US-75 & PGBT interchange', type: 'alert' },
          { time: '16:18', text: 'CRITICAL: Network gridlock warning - North Dallas Tollway', type: 'alert' }
        ],
        'logistics': [
          { time: '15:48', text: 'Predicted delivery bottleneck - Legacy West corridor', type: 'alert' },
          { time: '16:18', text: 'CRITICAL: Regional delays cascading from Watters Creek', type: 'alert' }
        ]
      };
      return sixtyMinForecasts[role];
    }
    
    return [];
  };

  const allEvents = [...events, ...getForecastEvents()];

  const getEventColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-emerald-400 bg-emerald-950/40 border-emerald-800/30';
      case 'warning': return 'text-amber-400 bg-amber-950/40 border-amber-800/30';
      case 'alert': return 'text-rose-400 bg-rose-950/40 border-rose-800/30';
      default: return 'text-slate-400 bg-slate-900/40 border-slate-700/30';
    }
  };

  return (
    <div className="h-16 w-full bg-[#0A0E13] border-t border-white/5 px-6 flex items-center gap-4 overflow-x-auto">
      <div className="text-slate-500 text-xs font-semibold uppercase tracking-widest whitespace-nowrap">
        Event Timeline
      </div>
      <div className="flex items-center gap-3">
        {allEvents.map((event, index) => (
          <div
            key={index}
            className={`flex items-center gap-2 px-3 py-1.5 rounded border ${getEventColor(event.type)} whitespace-nowrap transition-all duration-300`}
          >
            <span className="text-xs font-mono font-semibold">{event.time}</span>
            <span className="w-1 h-1 bg-current rounded-full" />
            <span className="text-xs">{event.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}