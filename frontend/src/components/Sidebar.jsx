import React from 'react';
import { LayoutDashboard, Users, Code, BookOpen, Layers, Sparkles } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'students', label: 'Studenten', icon: Users, badge: null },
    { id: 'api-docs', label: 'REST API & Specs', icon: Code, badge: 'Swagger' },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-900/60 border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Hauptnavigation
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tech Stack Info Widget */}
        <div className="p-4 rounded-xl glass-panel border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Tech Architecture</span>
          </div>
          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Backend:</span>
              <span className="font-mono font-medium text-slate-200">Spring Boot 3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Database:</span>
              <span className="font-mono font-medium text-slate-200">PostgreSQL / H2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Frontend:</span>
              <span className="font-mono font-medium text-slate-200">React 18 + Vite</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Styling:</span>
              <span className="font-mono font-medium text-slate-200">Tailwind CSS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-4 border-t border-slate-800/60 text-xs text-slate-500 text-center">
        Portfolio Full-Stack Demo
      </div>
    </aside>
  );
}
