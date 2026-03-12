import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function AIInsights({ explanation, fixes }) {
  if (!explanation) return null;

  return (
    <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 lg:p-8 shadow-2xl relative overflow-hidden group">
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl opacity-50 pointer-events-none group-hover:opacity-75 transition-opacity duration-1000"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl opacity-50 pointer-events-none group-hover:opacity-75 transition-opacity duration-1000"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row gap-8 lg:gap-12">
        
        {/* Explanation Section */}
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-indigo-500/20 p-2 rounded-lg border border-indigo-500/30 shadow-indigo-500/20 shadow-lg">
              <Sparkles className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              AI Incident Analysis
            </h3>
          </div>
          
          <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50 shadow-inner backdrop-blur-sm">
            <p className="text-slate-300 leading-relaxed text-lg font-medium">
              {explanation}
            </p>
          </div>
        </div>

        {/* Suggested Fixes Section */}
        <div className="flex-1 mt-6 md:mt-0">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-emerald-500/20 p-2 rounded-lg border border-emerald-500/30 shadow-emerald-500/20 shadow-lg">
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Suggested Fixes
            </h3>
          </div>
          
          <div className="space-y-4">
            {fixes && fixes.map((fix, idx) => (
              <div 
                key={idx} 
                className="flex items-start bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/80 transition-all group/fix shadow-inner backdrop-blur-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold mr-4 flex-shrink-0 border border-emerald-500/20 group-hover/fix:bg-emerald-500/20 group-hover/fix:scale-110 transition-transform">
                  {idx + 1}
                </div>
                <p className="text-slate-300 mt-1 font-medium">{fix}</p>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}
