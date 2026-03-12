import React from 'react';
import { Activity, RefreshCcw } from 'lucide-react';

export default function Header({ onReset }) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-10 shadow-lg">
      <div className="flex items-center space-x-3">
        <div className="bg-cyan-500/10 p-2 rounded-lg border border-cyan-500/20">
          <Activity className="w-6 h-6 text-cyan-400" />
        </div>
        <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Intelligent Log Analysis
        </h1>
      </div>
      <div>
        <button 
          onClick={onReset}
          className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors text-sm font-medium px-4 py-2 rounded-md hover:bg-slate-800"
        >
          <RefreshCcw className="w-4 h-4" />
          <span className="hidden sm:inline">New Analysis</span>
        </button>
      </div>
    </header>
  );
}
