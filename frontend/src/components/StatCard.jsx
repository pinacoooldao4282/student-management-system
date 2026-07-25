import React from 'react';

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'indigo' }) {
  const colorMap = {
    indigo: 'from-indigo-500/20 to-indigo-600/5 text-indigo-400 border-indigo-500/30 icon-bg-indigo',
    violet: 'from-violet-500/20 to-violet-600/5 text-violet-400 border-violet-500/30 icon-bg-violet',
    emerald: 'from-emerald-500/20 to-emerald-600/5 text-emerald-400 border-emerald-500/30 icon-bg-emerald',
    amber: 'from-amber-500/20 to-amber-600/5 text-amber-400 border-amber-500/30 icon-bg-amber',
  };

  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br ${colorMap[color]} border backdrop-blur-md glow-card relative overflow-hidden`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>
          <h3 className="text-3xl font-extrabold text-white mt-2 tracking-tight">{value}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 shadow-inner">
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
