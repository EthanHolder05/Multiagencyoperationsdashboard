import { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, ChevronDown } from 'lucide-react';

type Role = 'law-enforcement' | 'dot' | 'logistics';
type TimeState = 'now' | '+15' | '+30' | '+60';

interface AIAssistantProps {
  role: Role;
  time: TimeState;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export function AIAssistant({ role, time }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'AI Operations Assistant ready. Ask me about routes, incidents, or predictions.',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Route-related queries
    if (lowerMessage.includes('route') || lowerMessage.includes('path') || lowerMessage.includes('way')) {
      if (role === 'law-enforcement') {
        if (time === '+60') {
          return 'CRITICAL: Avoid US-75/PGBT interchange due to predicted incident escalation. Recommend Preston Rd to Campbell Rd route. ETA +8 min but safer corridor.';
        } else if (time === '+30') {
          return 'Optimal patrol route: CityLine → Campbell Rd → Legacy West. Monitor US-75 corridor for developing situations.';
        } else {
          return 'Current optimal routes are clear. Standard patrol patterns recommended through CityLine and Richardson Heights areas.';
        }
      } else if (role === 'dot') {
        if (time === '+60') {
          return 'Heavy congestion predicted on North Dallas Tollway and US-75. Divert traffic to Coit Rd and Jupiter Rd alternatives. Consider signal timing adjustments.';
        } else if (time === '+30') {
          return 'Moderate congestion building on PGBT westbound. Recommend alternate routes via Renner Rd and Arapaho Rd for commuters.';
        } else {
          return 'Traffic flow normal across major corridors. US-75 and DNT operating at optimal capacity.';
        }
      } else {
        if (time === '+60') {
          return 'ALERT: Watters Creek and Legacy West experiencing severe delays. Reroute deliveries through East Plano industrial corridors. Expected delay reduction: 25 minutes.';
        } else if (time === '+30') {
          return 'Legacy West showing early congestion signs. Consider alternate delivery routes through Richardson business district.';
        } else {
          return 'All freight corridors operating normally. Primary routes via Arapaho Rd and Renner Rd are clear for deliveries.';
        }
      }
    }

    // Incident queries
    if (lowerMessage.includes('incident') || lowerMessage.includes('accident') || lowerMessage.includes('emergency')) {
      if (time === '+60') {
        return `12 active incidents predicted. Highest probability zones: ${role === 'law-enforcement' ? 'US-75/PGBT, Campbell Rd' : role === 'dot' ? 'North Dallas Tollway, PGBT' : 'Watters Creek, Legacy West'}. Recommend increased monitoring.`;
      } else if (time === '+30') {
        return `8 incidents forecasted in next 30 minutes. Monitor high-risk areas: ${role === 'law-enforcement' ? 'Campbell Rd, CityLine' : role === 'dot' ? 'US-75/PGBT' : 'Legacy West'}.`;
      } else {
        return '3 active incidents currently. Situation stable. Standard response protocols in effect.';
      }
    }

    // Status queries
    if (lowerMessage.includes('status') || lowerMessage.includes('situation') || lowerMessage.includes('current')) {
      const statusLevel = time === '+60' ? 'HIGH ALERT' : time === '+30' ? 'ELEVATED' : time === '+15' ? 'MODERATE' : 'NORMAL';
      return `Current operational status: ${statusLevel}. ${role === 'law-enforcement' ? 'All units positioned. Patrol coverage optimal.' : role === 'dot' ? 'Traffic management systems active. Signal coordination normal.' : 'Logistics network operating within parameters. Delivery schedules on track.'}`;
    }

    // Time/prediction queries
    if (lowerMessage.includes('predict') || lowerMessage.includes('forecast') || lowerMessage.includes('future')) {
      if (time === 'now') {
        return 'Use the temporal controls above to view +15, +30, or +60 minute forecasts. AI models predict developing patterns across the metropolitan area.';
      } else {
        return `Currently viewing ${time} minute forecast. Risk zones indicate predicted ${role === 'law-enforcement' ? 'incident probabilities' : role === 'dot' ? 'congestion levels' : 'delivery delays'}. Advance time controls for extended predictions.`;
      }
    }

    // Default helpful response
    return `I can help with: route optimization, incident predictions, traffic analysis, and operational recommendations for ${role === 'law-enforcement' ? 'law enforcement' : role === 'dot' ? 'transportation management' : 'logistics operations'}. What specific information do you need?`;
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate AI response delay
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputValue),
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white p-4 rounded-full shadow-2xl transition-all duration-200 z-[9999] border border-blue-500/30 group"
        >
          <Bot className="w-6 h-6" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
          <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-black/80 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            AI Operations Assistant
          </div>
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-[#0A0E13] border border-white/10 rounded-lg shadow-2xl flex flex-col z-[9999]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-gradient-to-r from-blue-950/40 to-blue-900/20">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Bot className="w-5 h-5 text-blue-400" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              </div>
              <div>
                <div className="text-white text-sm font-semibold">AI Operations Assistant</div>
                <div className="text-slate-500 text-xs">Powered by Predictive Analytics</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#151A21] text-slate-200 border border-white/10'
                  }`}
                >
                  {message.sender === 'ai' && (
                    <div className="flex items-center gap-2 mb-1">
                      <Bot className="w-3 h-3 text-blue-400" />
                      <span className="text-blue-400 text-xs font-semibold">AI ASSISTANT</span>
                    </div>
                  )}
                  <div className="text-sm leading-relaxed">{message.text}</div>
                  <div className="text-xs opacity-60 mt-1">
                    {message.timestamp.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10 bg-[#0A0E13]">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about routes, incidents, predictions..."
                className="flex-1 bg-[#151A21] border border-white/10 rounded px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white p-2 rounded transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-slate-500 mt-2">
              Try: "What's the best route?" or "Show incident status"
            </div>
          </div>
        </div>
      )}
    </>
  );
}