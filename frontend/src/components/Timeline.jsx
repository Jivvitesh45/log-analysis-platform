import React from 'react';
import { Clock, AlertCircle, Info, ShieldAlert } from 'lucide-react';

export default function Timeline({ events }) {
  if (!events || events.length === 0) return null;

  const getIcon = (level) => {
    switch (level) {
      case 'ERROR': return <ShieldAlert className="w-5 h-5 text-red-500" />;
      case 'WARN': return <AlertCircle className="w-5 h-5 text-amber-500" />;
      case 'INFO': return <Info className="w-5 h-5 text-blue-400" />;
      default: return <Clock className="w-5 h-5 text-slate-400" />;
    }
  };

  const getBorderColor = (level) => {
    switch (level) {
      case 'ERROR': return 'border-red-500/20';
      case 'WARN': return 'border-amber-500/20';
      case 'INFO': return 'border-blue-500/20';
      default: return 'border-slate-700';
    }
  };

  const getBgColor = (level) => {
    switch (level) {
      case 'ERROR': return 'bg-red-500/10';
      case 'WARN': return 'bg-amber-500/10';
      case 'INFO': return 'bg-blue-500/5';
      default: return 'bg-slate-800';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-full flex flex-col shadow-xl">
      <div className="flex items-center space-x-3 mb-6">
        <Clock className="w-6 h-6 text-cyan-400" />
        <h3 className="text-xl font-semibold text-slate-100">Incident Timeline</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="relative pl-4 border-l-2 border-slate-800 pb-4">
          {events.map((event, index) => (
            <div key={index} className="mb-6 relative">
              {/* Event Marker node */}
              <div className="absolute -left-[27px] bg-slate-900 rounded-full p-1 border border-slate-700">
                {getIcon(event.level)}
              </div>
              
              <div className={`ml-4 p-4 rounded-lg border ${getBorderColor(event.level)} ${getBgColor(event.level)} shadow-sm transition-all hover:translate-x-1`}>
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase ${
                    event.level === 'ERROR' ? 'text-red-400 bg-red-400/10' :
                    event.level === 'WARN' ? 'text-amber-400 bg-amber-400/10' :
                    'text-blue-400 bg-blue-400/10'
                  }`}>
                    {event.level}
                  </span>
                  <span className="text-xs text-slate-500 font-mono tracking-wider">{event.time}</span>
                </div>
                <p className="text-slate-200 text-sm mt-2 font-medium leading-relaxed">
                  {event.event}
                </p>
              </div>
            </div>
          ))}
          
          <div className="absolute bottom-0 -left-[5px] w-2 h-2 rounded-full bg-slate-700"></div>
        </div>
      </div>
    </div>
  );
}
