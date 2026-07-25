import React from 'react';
import { GraduationCap, Bell, User, ExternalLink, Database, Server } from 'lucide-react';

export default function Navbar({ isMock, activeTab, setActiveTab, onOpenAddModal }) {
  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3 transition-colors">
      <div className="flex items-center justify-between">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-1 ring-white/20">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                CampusCore
              </h1>
              <span className="text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                PORTFOLIO v1.0
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Studentenverwaltung & Analytics</p>
          </div>
        </div>

        {/* Action Controls & Backend Status Indicator */}
        <div className="flex items-center gap-3">
          
          {/* Status Badge */}
          <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
            isMock 
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          }`}>
            <span className={`w-2 h-2 rounded-full ${isMock ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400 animate-pulse'}`} />
            {isMock ? 'Demo Mode (Mock API)' : 'Spring Boot Online'}
          </div>

          {/* Quick Action Button */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-lg text-sm font-semibold shadow-md shadow-indigo-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>+ Student anlegen</span>
          </button>
        </div>

      </div>
    </header>
  );
}
