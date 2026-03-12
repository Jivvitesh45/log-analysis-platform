import React from 'react';
import ErrorCharts from './ErrorCharts';
import Timeline from './Timeline';
import AIInsights from './AIInsights';

export default function Dashboard({ report }) {
  if (!report) return null;

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in zoom-in-95 duration-500 pb-12">
      <div className="flex items-center justify-between mt-4">
        <h2 className="text-3xl font-extrabold text-slate-100 flex items-center">
          <span className="bg-emerald-500 w-3 h-3 rounded-full mr-4 shadow-lg shadow-emerald-500/50 animate-pulse"></span>
          Incident Analysis Report
        </h2>
        
        <div className="bg-slate-800/50 px-4 py-2 rounded-lg text-sm font-medium text-slate-300 border border-slate-700 backdrop-blur-sm">
          Generated automatically
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8">
        
        {/* Left Column (Main Analysis) */}
        <div className="xl:col-span-8 space-y-6 md:space-y-8">
          
          {/* AI Explanation & Fixes */}
          <AIInsights 
            explanation={report.ai_explanation} 
            fixes={report.suggested_fixes} 
          />
          
          {/* Dashboard Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <ErrorCharts 
              frequency={report.error_patterns} 
              rootCause={report.root_cause_probability} 
            />
          </div>

        </div>

        {/* Right Column (Timeline) */}
        <div className="xl:col-span-4 h-full relative">
          <div className="sticky top-24 xl:h-[calc(100vh-8rem)]">
            <Timeline events={report.incident_timeline} />
          </div>
        </div>

      </div>
    </div>
  );
}
