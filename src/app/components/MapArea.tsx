import { LeafletMap } from './LeafletMap';

type Role = 'law-enforcement' | 'dot' | 'logistics';

interface MapAreaProps {
  role: Role;
  time: string;
}

export function MapArea({ role, time }: MapAreaProps) {
  const mapLabels: Record<Role, string> = {
    'law-enforcement': 'INCIDENT PROBABILITY ANALYSIS',
    'dot': 'TRAFFIC FLOW MONITORING',
    'logistics': 'FREIGHT CORRIDOR ASSESSMENT'
  };

  const legendLabels: Record<Role, string> = {
    'law-enforcement': 'Incident Risk',
    'dot': 'Congestion Level',
    'logistics': 'Delay Risk'
  };

  // Professional color palette - more muted and appropriate
  const getRoleColor = (opacity: number) => {
    const colors = {
      'law-enforcement': `rgba(220, 85, 85, ${opacity})`, // More visible crimson
      'dot': `rgba(120, 140, 170, ${opacity})`, // Brighter slate blue
      'logistics': `rgba(45, 170, 170, ${opacity})` // Brighter teal/cyan
    };
    return colors[role];
  };

  // Time-based intensity
  const getIntensity = () => {
    if (time === '+60') return 'opacity-90';
    if (time === '+30') return 'opacity-70';
    if (time === '+15') return 'opacity-50';
    return 'opacity-40';
  };

  return (
    <div className="bg-[#1B2029] relative overflow-hidden h-full w-full transition-all duration-300">
      {/* Map Overlay Label */}
      <div className="absolute top-6 left-6 bg-black/40 backdrop-blur-sm px-4 py-2 rounded text-white text-sm font-medium border border-white/10 z-30">
        {mapLabels[role]}
      </div>

      {/* Actual Map - Richardson/Plano Area */}
      <div className="relative w-full h-full">
        {/* LeafletMap component - Fixed view */}
        <LeafletMap className="w-full h-full" />

        {/* Dark overlay for tactical look */}
        <div className="absolute inset-0 bg-[#0E1116]/40 pointer-events-none z-10" />

        {/* Risk zones - location-specific emerging incidents */}
        <div className="absolute inset-0 pointer-events-none z-20">
          {/* Base risk zones - always visible */}
          {/* CityLine Richardson area - baseline activity */}
          <div 
            className="absolute top-[45%] left-[40%] w-48 h-48 rounded-full blur-[40px] transition-all duration-700 opacity-50"
            style={{ backgroundColor: getRoleColor(0.5) }}
          />

          {/* +15 min: New risks emerge in different areas */}
          {(time === '+15' || time === '+30' || time === '+60') && (
            <>
              {/* Campbell Rd @ US-75 - Northeast quadrant */}
              <div 
                className="absolute top-[32%] left-[52%] w-52 h-52 rounded-full blur-[42px] transition-all duration-700 opacity-55"
                style={{ backgroundColor: getRoleColor(0.55) }}
              />
              
              {/* Legacy West - Northwest area */}
              <div 
                className="absolute top-[25%] right-[20%] w-46 h-46 rounded-full blur-[38px] transition-all duration-700 opacity-52"
                style={{ backgroundColor: getRoleColor(0.5) }}
              />

              {/* East Plano - Far right */}
              <div 
                className="absolute top-[50%] right-[15%] w-44 h-44 rounded-full blur-[36px] transition-all duration-700 opacity-50"
                style={{ backgroundColor: getRoleColor(0.48) }}
              />
            </>
          )}

          {/* +30 min: Additional risks develop across the map */}
          {(time === '+30' || time === '+60') && (
            <>
              {/* US-75 / PGBT interchange - Central south */}
              <div 
                className="absolute top-[58%] left-[46%] w-60 h-60 rounded-full blur-[45px] transition-all duration-700 opacity-65"
                style={{ backgroundColor: getRoleColor(0.65) }}
              />
              
              {/* Arapaho Rd corridor - West central */}
              <div 
                className="absolute top-[48%] left-[28%] w-50 h-50 rounded-full blur-[40px] transition-all duration-700 opacity-58"
                style={{ backgroundColor: getRoleColor(0.58) }}
              />

              {/* Watters Creek area - North central */}
              <div 
                className="absolute top-[20%] left-[45%] w-54 h-54 rounded-full blur-[43px] transition-all duration-700 opacity-62"
                style={{ backgroundColor: getRoleColor(0.6) }}
              />

              {/* Spring Valley - Southwest */}
              <div 
                className="absolute top-[62%] left-[32%] w-48 h-48 rounded-full blur-[38px] transition-all duration-700 opacity-56"
                style={{ backgroundColor: getRoleColor(0.55) }}
              />

              {/* Renner Rd - North */}
              <div 
                className="absolute top-[28%] left-[35%] w-46 h-46 rounded-full blur-[37px] transition-all duration-700 opacity-54"
                style={{ backgroundColor: getRoleColor(0.52) }}
              />
            </>
          )}

          {/* +60 min: Critical cascading risks spread throughout */}
          {time === '+60' && (
            <>
              {/* North Dallas Tollway - Far northwest */}
              <div 
                className="absolute top-[18%] right-[12%] w-64 h-64 rounded-full blur-[48px] transition-all duration-700 opacity-75 animate-pulse"
                style={{ backgroundColor: getRoleColor(0.75) }}
              />
              
              {/* George Bush Turnpike west - Far west */}
              <div 
                className="absolute top-[55%] left-[18%] w-58 h-58 rounded-full blur-[45px] transition-all duration-700 opacity-70 animate-pulse"
                style={{ backgroundColor: getRoleColor(0.7) }}
              />

              {/* Belt Line Rd - South central */}
              <div 
                className="absolute top-[68%] left-[42%] w-56 h-56 rounded-full blur-[43px] transition-all duration-700 opacity-68"
                style={{ backgroundColor: getRoleColor(0.68) }}
              />

              {/* Coit Rd corridor - East central */}
              <div 
                className="absolute top-[40%] right-[22%] w-54 h-54 rounded-full blur-[42px] transition-all duration-700 opacity-66"
                style={{ backgroundColor: getRoleColor(0.65) }}
              />

              {/* Plano Parkway - Far east */}
              <div 
                className="absolute top-[35%] right-[8%] w-52 h-52 rounded-full blur-[40px] transition-all duration-700 opacity-64"
                style={{ backgroundColor: getRoleColor(0.62) }}
              />

              {/* Preston Rd - Northwest corridor */}
              <div 
                className="absolute top-[38%] left-[25%] w-50 h-50 rounded-full blur-[38px] transition-all duration-700 opacity-62"
                style={{ backgroundColor: getRoleColor(0.6) }}
              />

              {/* Jupiter Rd - Southeast */}
              <div 
                className="absolute top-[65%] right-[18%] w-48 h-48 rounded-full blur-[37px] transition-all duration-700 opacity-60"
                style={{ backgroundColor: getRoleColor(0.58) }}
              />
            </>
          )}
        </div>

        {/* Coordinate overlay */}
        <div className="absolute top-4 right-6 text-right text-white/30 text-xs font-mono z-30">
          <div>Richardson/Plano, TX</div>
          <div>LAT: 32.9700</div>
          <div>LON: -96.7100</div>
        </div>
      </div>

      {/* Time indicator */}
      {time !== 'now' && (
        <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-sm px-4 py-2 rounded text-white text-xs font-medium border border-white/20 z-30">
          Forecast: {time} minutes
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-6 left-6 bg-black/40 backdrop-blur-sm px-4 py-3 rounded border border-white/10 text-xs z-30">
        <div className="text-white/80 font-medium mb-2">
          {legendLabels[role]}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: getRoleColor(0.9) }} />
              <span className="text-white/60">High</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: getRoleColor(0.5) }} />
              <span className="text-white/60">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: getRoleColor(0.2) }} />
              <span className="text-white/60">Low</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}