type Role = 'law-enforcement' | 'dot' | 'logistics';

interface RightPanelProps {
  role: Role;
  time: string;
}

export function RightPanel({ role, time }: RightPanelProps) {
  const roleConfig: Record<Role, { 
    title: string; 
    accentColor: string; 
    borderColor: string; 
    dotColor: string;
    bgColor: string;
  }> = {
    'law-enforcement': {
      title: 'ENFORCEMENT INSIGHTS',
      accentColor: 'bg-rose-950/20 border-rose-900/40',
      borderColor: 'border-rose-900/30',
      dotColor: 'bg-rose-500',
      bgColor: 'bg-rose-950/30'
    },
    'dot': {
      title: 'INFRASTRUCTURE INSIGHTS',
      accentColor: 'bg-slate-900/20 border-slate-700/40',
      borderColor: 'border-slate-700/30',
      dotColor: 'bg-slate-500',
      bgColor: 'bg-slate-900/30'
    },
    'logistics': {
      title: 'LOGISTICS INSIGHTS',
      accentColor: 'bg-cyan-950/20 border-cyan-900/40',
      borderColor: 'border-cyan-900/30',
      dotColor: 'bg-cyan-500',
      bgColor: 'bg-cyan-950/30'
    }
  };

  const config = roleConfig[role];

  // Anomaly Alerts with What/Where/Why/What-to-check format
  const getAnomalyAlerts = () => {
    if (time === 'now') {
      const alerts: Record<Role, Array<{
        what: string;
        where: string;
        why: string;
        action: string;
      }>> = {
        'law-enforcement': [
          {
            what: 'Sudden speed drop detected',
            where: 'US-75 Northbound @ Campbell Rd',
            why: 'Traffic reduced from 65mph to 15mph in 3 minutes',
            action: 'Check for collision or breakdown'
          }
        ],
        'dot': [
          {
            what: 'Sensor anomaly detected',
            where: 'Renner Rd signal cluster',
            why: 'Volume data inconsistent with adjacent sensors',
            action: 'Verify sensor calibration'
          }
        ],
        'logistics': [
          {
            what: 'Delivery cluster forming',
            where: 'CityLine Richardson area',
            why: '47 vehicles converging in 0.3 sq mi',
            action: 'Monitor parking/loading zone capacity'
          }
        ]
      };
      return alerts[role];
    }
    
    if (time === '+15') {
      const alerts: Record<Role, Array<{
        what: string;
        where: string;
        why: string;
        action: string;
      }>> = {
        'law-enforcement': [
          {
            what: 'Shockwave pattern forming',
            where: 'US-75 between Campbell & Arapaho',
            why: 'Stop-and-go traffic propagating southbound',
            action: 'Stage units for potential secondary incidents'
          }
        ],
        'dot': [
          {
            what: 'Flow imbalance developing',
            where: 'PGBT eastbound lanes',
            why: 'Inbound 42% slower than outbound',
            action: 'Prepare signal timing adjustment'
          }
        ],
        'logistics': [
          {
            what: 'Route efficiency dropping',
            where: 'Legacy West corridor',
            why: 'Travel time +8min above baseline',
            action: 'Consider alternate routing for active fleet'
          }
        ]
      };
      return alerts[role];
    }

    if (time === '+30' || time === '+60') {
      const alerts: Record<Role, Array<{
        what: string;
        where: string;
        why: string;
        action: string;
      }>> = {
        'law-enforcement': [
          {
            what: 'Multi-incident risk escalating',
            where: 'US-75 / PGBT interchange',
            why: 'Congestion + rain + truck density',
            action: 'Pre-position emergency response units'
          },
          ...(time === '+60' ? [{
            what: 'CRITICAL: Collision probability spike',
            where: 'North Dallas Tollway corridor',
            why: 'Speed variance >35mph + weather conditions',
            action: 'Deploy enforcement presence immediately'
          }] : [])
        ],
        'dot': [
          {
            what: 'Congestion cascade imminent',
            where: 'US-75 corridor system-wide',
            why: 'Volume approaching 95% capacity',
            action: 'Activate demand management protocols'
          },
          ...(time === '+60' ? [{
            what: 'CRITICAL: Network gridlock warning',
            where: 'North Dallas Tollway & PGBT',
            why: 'Multiple chokepoints forming simultaneously',
            action: 'Implement emergency traffic control'
          }] : [])
        ],
        'logistics': [
          {
            what: 'Delivery window compression',
            where: 'Watters Creek distribution zone',
            why: 'Bottleneck causing +18min delays',
            action: 'Reroute pending deliveries to alternate hubs'
          },
          ...(time === '+60' ? [{
            what: 'CRITICAL: Supply chain cascade',
            where: 'Regional distribution network',
            why: 'Delays propagating across 4 major corridors',
            action: 'Escalate to regional ops coordination'
          }] : [])
        ]
      };
      return alerts[role];
    }

    return [];
  };

  // Patrol / Resource Recommendations
  const getRecommendations = () => {
    const recommendations: Record<Role, Array<{
      title: string;
      description: string;
      confidence: string;
    }>> = {
      'law-enforcement': [
        {
          title: 'Patrol Positioning',
          description: time === '+60' 
            ? 'Stage units at US-75 / PGBT interchange. High collision probability in 45-60 min window.'
            : time === '+30'
            ? 'Position enforcement at Campbell Rd corridor for preventive presence.'
            : 'Maintain mobile patrols on US-75 with focus on CityLine area.',
          confidence: time === '+60' ? '82%' : time === '+30' ? '76%' : '91%'
        },
        {
          title: 'Emergency Routing',
          description: time === '+60'
            ? 'Avoid North Dallas Tollway. Use service roads or Belt Line as alternate.'
            : time === '+30'
            ? 'US-75 slowing. Consider parallel routes for response.'
            : 'All primary routes clear for emergency response.',
          confidence: time === '+60' ? '88%' : time === '+30' ? '84%' : '94%'
        }
      ],
      'dot': [
        {
          title: 'Signal Optimization',
          description: time === '+60'
            ? 'Implement emergency signal timing on US-75. Prioritize throughput over progression.'
            : time === '+30'
            ? 'Adjust PGBT interchange timing to balance inbound/outbound flow.'
            : 'Current signal plans operating within normal parameters.',
          confidence: time === '+60' ? '79%' : time === '+30' ? '85%' : '93%'
        },
        {
          title: 'Capacity Management',
          description: time === '+60'
            ? 'Network approaching critical capacity. Consider ramp metering activation.'
            : time === '+30'
            ? 'Monitor Campbell Rd for potential bottleneck development.'
            : 'All corridors operating below critical thresholds.',
          confidence: time === '+60' ? '86%' : time === '+30' ? '82%' : '96%'
        }
      ],
      'logistics': [
        {
          title: 'Route Optimization',
          description: time === '+60'
            ? 'Divert fleet from Watters Creek zone. Use Legacy corridor as primary.'
            : time === '+30'
            ? 'Delay non-critical deliveries by 30min to avoid peak congestion.'
            : 'Current routes operating efficiently. No adjustments needed.',
          confidence: time === '+60' ? '84%' : time === '+30' ? '80%' : '92%'
        },
        {
          title: 'Fleet Positioning',
          description: time === '+60'
            ? 'Reposition 23 vehicles to northern staging areas to avoid gridlock.'
            : time === '+30'
            ? 'Monitor Legacy West corridor for potential slowdowns.'
            : 'Fleet distribution optimal for current conditions.',
          confidence: time === '+60' ? '81%' : time === '+30' ? '87%' : '95%'
        }
      ]
    };

    return recommendations[role];
  };

  // Explainability - Why these predictions
  const getExplainability = () => {
    const factors: Record<Role, Array<{
      factor: string;
      impact: string;
      weight: string;
    }>> = {
      'law-enforcement': [
        { factor: 'Weather Conditions', impact: time === '+60' ? 'High' : time === '+30' ? 'Moderate' : 'Low', weight: '28%' },
        { factor: 'Traffic Volume', impact: time === '+60' ? 'High' : time === '+30' ? 'Moderate' : 'Normal', weight: '24%' },
        { factor: 'Time of Day Pattern', impact: time === '+60' ? 'Peak Risk' : time === '+30' ? 'Elevated' : 'Normal', weight: '22%' },
        { factor: 'Historical Incident Data', impact: 'Contributing', weight: '18%' },
        { factor: 'Vehicle Mix (Trucks)', impact: time === '+60' ? 'High' : 'Moderate', weight: '8%' }
      ],
      'dot': [
        { factor: 'Traffic Demand', impact: time === '+60' ? 'Critical' : time === '+30' ? 'High' : 'Normal', weight: '32%' },
        { factor: 'Network Capacity', impact: time === '+60' ? 'At Limit' : time === '+30' ? 'Stressed' : 'Available', weight: '26%' },
        { factor: 'Weather Impact', impact: time === '+60' ? 'Severe' : time === '+30' ? 'Moderate' : 'Minimal', weight: '20%' },
        { factor: 'Signal Timing Efficiency', impact: 'Optimized', weight: '14%' },
        { factor: 'Construction Zones', impact: 'Minor', weight: '8%' }
      ],
      'logistics': [
        { factor: 'Delivery Density', impact: time === '+60' ? 'Very High' : time === '+30' ? 'High' : 'Moderate', weight: '30%' },
        { factor: 'Route Congestion', impact: time === '+60' ? 'Critical' : time === '+30' ? 'Elevated' : 'Normal', weight: '27%' },
        { factor: 'Time Window Constraints', impact: time === '+60' ? 'Severe' : 'Active', weight: '23%' },
        { factor: 'Weather Delays', impact: time === '+60' ? 'High' : time === '+30' ? 'Moderate' : 'Low', weight: '12%' },
        { factor: 'Loading Zone Availability', impact: time === '+60' ? 'Saturated' : 'Available', weight: '8%' }
      ]
    };

    return factors[role];
  };

  const anomalies = getAnomalyAlerts();
  const recommendations = getRecommendations();
  const explainability = getExplainability();

  return (
    <div className="w-96 bg-[#0D1117] border-l border-white/5 p-5 flex flex-col gap-5 overflow-y-auto">
      {/* Panel Title */}
      <div className="flex items-center gap-3">
        <div className={`w-1 h-6 rounded-full ${config.dotColor}`} />
        <div className="text-white text-xs font-bold tracking-widest uppercase">
          {config.title}
        </div>
      </div>

      {/* Anomaly Alerts Section */}
      {anomalies.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
            Active Anomalies
          </div>
          {anomalies.map((alert, index) => (
            <div
              key={index}
              className="border border-amber-800/50 bg-amber-950/30 rounded p-3"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
                <div className="text-amber-400 font-bold text-xs uppercase">
                  {alert.what}
                </div>
              </div>
              <div className="space-y-1.5 text-xs">
                <div>
                  <span className="text-slate-500 font-semibold">Where:</span>
                  <span className="text-amber-300/80 ml-1">{alert.where}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Why:</span>
                  <span className="text-amber-300/70 ml-1">{alert.why}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Action:</span>
                  <span className="text-amber-200 ml-1 font-medium">{alert.action}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recommendations Section */}
      <div className="flex flex-col gap-2">
        <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
          Recommendations
        </div>
        {recommendations.map((rec, index) => (
          <div
            key={index}
            className={`border ${config.accentColor} rounded p-3`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-white font-semibold text-xs uppercase tracking-wide">
                {rec.title}
              </div>
              <div className="text-emerald-400 text-xs font-mono font-bold">
                {rec.confidence}
              </div>
            </div>
            <div className="text-slate-400 text-xs leading-relaxed">
              {rec.description}
            </div>
          </div>
        ))}
      </div>

      {/* Explainability Section */}
      <div className="flex flex-col gap-2">
        <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
          Contributing Factors
        </div>
        <div className={`border ${config.borderColor} ${config.bgColor} rounded p-3`}>
          <div className="space-y-2">
            {explainability.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <div className="flex-1">
                  <div className="text-slate-300 font-medium">{item.factor}</div>
                  <div className="text-slate-500 text-xs">{item.impact}</div>
                </div>
                <div className="text-slate-400 font-mono font-semibold text-xs">
                  {item.weight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Statistics Footer */}
      <div className="mt-auto pt-4 border-t border-white/5">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#151A21] border border-white/5 rounded p-3">
            <div className="text-slate-500 text-xs mb-1 font-semibold uppercase tracking-wider">
              Data Points
            </div>
            <div className="text-white text-2xl font-bold">
              {time === '+60' ? '847' : time === '+30' ? '823' : '801'}
            </div>
          </div>
          <div className="bg-[#151A21] border border-white/5 rounded p-3">
            <div className="text-slate-500 text-xs mb-1 font-semibold uppercase tracking-wider">
              Confidence
            </div>
            <div className="text-white text-2xl font-bold">
              {time === '+60' ? '76%' : time === '+30' ? '88%' : '94%'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
