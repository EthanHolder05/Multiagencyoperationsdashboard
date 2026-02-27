import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

type Role = 'law-enforcement' | 'dot' | 'logistics';
type TimeState = 'now' | '+15' | '+30' | '+60';

interface TopBarProps {
  role: Role;
  time: TimeState;
  onRoleChange: (role: Role) => void;
  onTimeChange: (time: TimeState) => void;
}

export function TopBar({ role, time, onRoleChange, onTimeChange }: TopBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [expandedMetric, setExpandedMetric] = useState<string | null>(null);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const roleLabels: Record<Role, string> = {
    'law-enforcement': 'Law Enforcement',
    'dot': 'Transportation',
    'logistics': 'Logistics'
  };

  const roleColors: Record<Role, string> = {
    'law-enforcement': 'bg-rose-900/30 text-rose-300 border-rose-800/50',
    'dot': 'bg-slate-700/30 text-slate-300 border-slate-600/50',
    'logistics': 'bg-cyan-900/30 text-cyan-300 border-cyan-800/50'
  };

  const timeOptions: TimeState[] = ['now', '+15', '+30', '+60'];

  // Global Status Metrics - changes based on time and role
  const getStatusMetrics = () => {
    const congestionLevel = time === '+60' ? 'HIGH' : time === '+30' ? 'ELEVATED' : time === '+15' ? 'MODERATE' : 'NORMAL';
    const congestionColor = time === '+60' ? 'text-rose-400 bg-rose-950/40 border-rose-800/30' : 
                            time === '+30' ? 'text-amber-400 bg-amber-950/40 border-amber-800/30' : 
                            time === '+15' ? 'text-yellow-400 bg-yellow-950/40 border-yellow-800/30' : 
                            'text-emerald-400 bg-emerald-950/40 border-emerald-800/30';
    
    const activeIncidents = time === '+60' ? 12 : time === '+30' ? 8 : time === '+15' ? 5 : 3;
    
    const roleSpecificHighRisk: Record<Role, string> = {
      'law-enforcement': time === '+60' ? 'US-75 / PGBT' : time === '+30' ? 'Campbell Rd' : 'CityLine',
      'dot': time === '+60' ? 'North Dallas Tollway' : time === '+30' ? 'US-75 / PGBT' : 'Renner Rd',
      'logistics': time === '+60' ? 'Watters Creek' : time === '+30' ? 'Legacy West' : 'Arapaho Rd'
    };

    return {
      congestionLevel,
      congestionColor,
      activeIncidents,
      highRiskCorridor: roleSpecificHighRisk[role],
      weather: 'Rain, 65°F'
    };
  };

  // Analytics for City Status
  const getStatusAnalytics = () => {
    const analytics: Record<Role, any> = {
      'law-enforcement': {
        calculation: [
          { metric: 'Active Incidents', value: time === '+60' ? '12' : time === '+30' ? '8' : '3', weight: '35%' },
          { metric: 'Predicted Incidents', value: time === '+60' ? '18' : time === '+30' ? '11' : '5', weight: '25%' },
          { metric: 'Traffic Density Score', value: time === '+60' ? '8.4/10' : time === '+30' ? '6.7/10' : '4.2/10', weight: '20%' },
          { metric: 'Weather Impact Factor', value: time === '+60' ? '7.8/10' : time === '+30' ? '5.2/10' : '2.1/10', weight: '15%' },
          { metric: 'Historical Pattern Match', value: time === '+60' ? '92%' : time === '+30' ? '85%' : '78%', weight: '5%' }
        ],
        formula: 'Weighted sum of incident probability, traffic density, weather conditions, and historical patterns normalized to 0-10 scale'
      },
      'dot': {
        calculation: [
          { metric: 'Network Capacity Used', value: time === '+60' ? '94%' : time === '+30' ? '78%' : '62%', weight: '30%' },
          { metric: 'Average Speed Reduction', value: time === '+60' ? '42%' : time === '+30' ? '28%' : '12%', weight: '25%' },
          { metric: 'Congestion Hot Spots', value: time === '+60' ? '15' : time === '+30' ? '9' : '4', weight: '20%' },
          { metric: 'Signal Efficiency', value: time === '+60' ? '68%' : time === '+30' ? '81%' : '93%', weight: '15%' },
          { metric: 'Travel Time Index', value: time === '+60' ? '2.8' : time === '+30' ? '1.9' : '1.2', weight: '10%' }
        ],
        formula: 'Composite of capacity utilization, speed variance, congestion density, and travel time compared to free-flow baseline'
      },
      'logistics': {
        calculation: [
          { metric: 'Delivery Delays Active', value: time === '+60' ? '34' : time === '+30' ? '19' : '7', weight: '30%' },
          { metric: 'Fleet Efficiency Score', value: time === '+60' ? '61%' : time === '+30' ? '78%' : '89%', weight: '25%' },
          { metric: 'Route Deviation Avg', value: time === '+60' ? '+22 min' : time === '+30' ? '+12 min' : '+3 min', weight: '20%' },
          { metric: 'Loading Zone Saturation', value: time === '+60' ? '88%' : time === '+30' ? '71%' : '54%', weight: '15%' },
          { metric: 'On-Time Performance', value: time === '+60' ? '67%' : time === '+30' ? '82%' : '94%', weight: '10%' }
        ],
        formula: 'Aggregated delay impact, route efficiency, zone utilization, and on-time delivery metrics with real-time adjustments'
      }
    };
    return analytics[role];
  };

  // Analytics for Highest Risk
  const getHighestRiskAnalytics = () => {
    const zones: Record<Role, any> = {
      'law-enforcement': {
        calculation: [
          { metric: 'Collision Probability', value: time === '+60' ? '84%' : time === '+30' ? '67%' : '42%', weight: '40%' },
          { metric: 'Traffic Volume Density', value: time === '+60' ? '9.2/10' : time === '+30' ? '7.5/10' : '5.8/10', weight: '25%' },
          { metric: 'Speed Variance Factor', value: time === '+60' ? '38 mph' : time === '+30' ? '26 mph' : '18 mph', weight: '20%' },
          { metric: 'Historical Incident Rate', value: time === '+60' ? '3.2/day' : time === '+30' ? '2.1/day' : '1.3/day', weight: '10%' },
          { metric: 'Weather Multiplier', value: time === '+60' ? '1.8x' : time === '+30' ? '1.4x' : '1.1x', weight: '5%' }
        ],
        algorithm: 'Machine learning model trained on 5 years of incident data with real-time sensor inputs, weather API, and traffic flow patterns'
      },
      'dot': {
        calculation: [
          { metric: 'Congestion Severity Index', value: time === '+60' ? '9.1/10' : time === '+30' ? '7.3/10' : '5.1/10', weight: '35%' },
          { metric: 'Volume/Capacity Ratio', value: time === '+60' ? '0.96' : time === '+30' ? '0.82' : '0.68', weight: '30%' },
          { metric: 'Bottleneck Density', value: time === '+60' ? '8 zones' : time === '+30' ? '5 zones' : '2 zones', weight: '20%' },
          { metric: 'Queue Length (miles)', value: time === '+60' ? '4.8' : time === '+30' ? '2.6' : '0.9', weight: '10%' },
          { metric: 'Propagation Speed', value: time === '+60' ? '12 mph' : time === '+30' ? '8 mph' : '5 mph', weight: '5%' }
        ],
        algorithm: 'Real-time traffic sensors, loop detectors, and predictive modeling using neural networks for congestion propagation'
      },
      'logistics': {
        calculation: [
          { metric: 'Average Delay Time', value: time === '+60' ? '+28 min' : time === '+30' ? '+15 min' : '+6 min', weight: '35%' },
          { metric: 'Route Blockage Count', value: time === '+60' ? '11' : time === '+30' ? '6' : '2', weight: '25%' },
          { metric: 'Vehicle Density (per sq mi)', value: time === '+60' ? '78' : time === '+30' ? '54' : '32', weight: '20%' },
          { metric: 'Loading Zone Wait Time', value: time === '+60' ? '18 min' : time === '+30' ? '11 min' : '5 min', weight: '15%' },
          { metric: 'Failed Delivery Rate', value: time === '+60' ? '14%' : time === '+30' ? '8%' : '3%', weight: '5%' }
        ],
        algorithm: 'Fleet tracking data, historical delivery patterns, real-time traffic integration, and zone capacity modeling'
      }
    };
    return zones[role];
  };

  const status = getStatusMetrics();
  const statusAnalytics = getStatusAnalytics();
  const riskAnalytics = getHighestRiskAnalytics();

  return (
    <div className="h-auto w-full bg-[#0A0E13] border-b border-white/5 flex flex-col relative z-[200]">
      {/* Top Row: Title and Controls */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/5">
        {/* Title */}
        <div className="flex items-center gap-3 min-w-0 flex-shrink-0">
          <div className="w-1 h-8 bg-gradient-to-b from-slate-400 to-slate-600 rounded-full" />
          <div>
            <div className="text-white text-sm font-semibold tracking-wide">
              MULTI-AGENCY OPERATIONS CENTER
            </div>
            <div className="text-slate-500 text-xs font-medium">
              Richardson/Plano Metropolitan Area
            </div>
          </div>
        </div>

        {/* Role Switcher */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {(Object.keys(roleLabels) as Role[]).map((r) => (
            <button
              key={r}
              onClick={() => onRoleChange(r)}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border rounded ${
                role === r
                  ? roleColors[r]
                  : 'text-slate-500 border-transparent hover:text-slate-300 hover:border-slate-700/50'
              }`}
            >
              {roleLabels[r]}
            </button>
          ))}
        </div>

        {/* Time Controls */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
            Temporal View
          </div>
          <div className="flex items-center gap-1 bg-[#151A21] border border-white/5 rounded p-1">
            {timeOptions.map((t) => (
              <button
                key={t}
                onClick={() => onTimeChange(t)}
                className={`px-4 py-1.5 text-xs font-semibold rounded transition-all duration-200 ${
                  time === t
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {t === 'now' ? 'CURRENT' : t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* System Status Badge */}
        <div className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-800/30 text-emerald-400 px-4 py-1.5 rounded text-xs font-semibold uppercase tracking-wider flex-shrink-0">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          System Operational
        </div>
      </div>

      {/* Bottom Row: Global Status Bar */}
      <div className="flex items-center justify-between px-6 py-3 min-h-[48px]">
        <div className="flex items-center gap-8 flex-wrap">
          {/* City Status with dropdown */}
          <div className="flex items-center gap-2 flex-shrink-0 relative">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">City Status:</span>
            <div className={`flex items-center gap-2 px-3 py-1 rounded border text-xs font-bold uppercase tracking-wider whitespace-nowrap ${status.congestionColor}`}>
              <div className="w-1.5 h-1.5 bg-current rounded-full" />
              {status.congestionLevel}
            </div>
            <button
              onClick={() => setExpandedMetric(expandedMetric === 'status' ? null : 'status')}
              className="text-slate-500 hover:text-slate-300 transition-colors ml-1"
            >
              {expandedMetric === 'status' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {/* City Status Popup */}
            {expandedMetric === 'status' && (
              <div className="absolute top-full left-0 mt-2 w-[500px] bg-[#0A0E13] border border-white/10 rounded-lg shadow-2xl z-[300] p-4">
                <div className="space-y-3">
                  <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
                    City Status Calculation Breakdown
                  </div>
                  <div className="space-y-2">
                    {statusAnalytics.calculation.map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between bg-[#151A21] border border-white/5 rounded p-2">
                        <div className="flex-1">
                          <div className="text-slate-300 text-xs font-medium">{item.metric}</div>
                          <div className="text-white text-sm font-bold mt-0.5">{item.value}</div>
                        </div>
                        <div className="text-emerald-400 font-mono font-semibold text-sm">
                          {item.weight}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <div className="text-xs text-slate-400 mb-1 font-semibold">Algorithm:</div>
                    <div className="text-xs text-slate-500 italic leading-relaxed">
                      {statusAnalytics.formula}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Active Incidents - no dropdown */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Active Incidents:</span>
            <div className="text-white text-sm font-bold whitespace-nowrap">{status.activeIncidents}</div>
          </div>

          {/* Weather */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Weather:</span>
            <div className="text-slate-300 text-xs font-medium whitespace-nowrap">{status.weather}</div>
          </div>

          {/* Highest Risk Corridor with dropdown */}
          <div className="flex items-center gap-2 flex-shrink-0 relative">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Highest Risk:</span>
            <div className="text-amber-400 text-xs font-bold uppercase whitespace-nowrap">{status.highRiskCorridor}</div>
            <button
              onClick={() => setExpandedMetric(expandedMetric === 'risk' ? null : 'risk')}
              className="text-slate-500 hover:text-slate-300 transition-colors"
            >
              {expandedMetric === 'risk' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Highest Risk Popup */}
            {expandedMetric === 'risk' && (
              <div className="absolute top-full right-0 mt-2 w-[500px] bg-[#0A0E13] border border-white/10 rounded-lg shadow-2xl z-[300] p-4">
                <div className="space-y-3">
                  <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
                    Risk Zone Calculation - {status.highRiskCorridor}
                  </div>
                  <div className="space-y-2">
                    {riskAnalytics.calculation.map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between bg-[#151A21] border border-white/5 rounded p-2">
                        <div className="flex-1">
                          <div className="text-slate-300 text-xs font-medium">{item.metric}</div>
                          <div className="text-white text-sm font-bold mt-0.5">{item.value}</div>
                        </div>
                        <div className="text-amber-400 font-mono font-semibold text-sm">
                          {item.weight}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <div className="text-xs text-slate-400 mb-1 font-semibold">Data Source:</div>
                    <div className="text-xs text-slate-500 italic leading-relaxed">
                      {riskAnalytics.algorithm}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Current Time */}
        <div className="text-slate-400 text-xs font-mono flex-shrink-0">
          {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
      </div>
    </div>
  );
}