import React from 'react';
import { Users, GraduationCap, Clock, Award, ArrowUpRight, Plus, Sparkles, PieChart } from 'lucide-react';
import StatCard from './StatCard';

export default function DashboardView({ stats, onNavigateToStudents, onOpenAddModal, onViewDetail }) {
  if (!stats) {
    return (
      <div className="p-8 text-center text-slate-400">
        <div className="animate-spin w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-4" />
        Lade Dashboard-Daten...
      </div>
    );
  }

  const { totalStudents = 0, averageSemester = 0, studentsByStudyProgram = {}, recentStudents = [] } = stats;

  // Find top study program
  const topProgram = Object.entries(studentsByStudyProgram).reduce(
    (max, curr) => (curr[1] > max[1] ? curr : max),
    ['Keine', 0]
  );

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-900/60 via-slate-900 to-slate-900 border border-indigo-500/20 p-6 md:p-8">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Overview & Metrics</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Willkommen im Studentenverwaltungssystem
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Echtzeit-Übersicht aller immatrikulierten Studenten, Verteilungen nach Studiengängen und kürzliche Registrierungen.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={onOpenAddModal}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow border border-indigo-400/30 flex items-center gap-2 transition"
            >
              <Plus className="w-4 h-4" />
              Neuen Student anlegen
            </button>
            <button
              onClick={onNavigateToStudents}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 flex items-center gap-2 transition"
            >
              Alle Studenten verwalten
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Gesamte Studenten"
          value={totalStudents}
          subtitle="Aktuell immatrikuliert"
          icon={Users}
          color="indigo"
        />
        <StatCard
          title="Ø Semester"
          value={`${averageSemester} Sem.`}
          subtitle="Durchschnitt aller Studiengänge"
          icon={Clock}
          color="emerald"
        />
        <StatCard
          title="Top Studiengang"
          value={topProgram[0]}
          subtitle={`${topProgram[1]} Studenten`}
          icon={GraduationCap}
          color="violet"
        />
        <StatCard
          title="Neuzugänge"
          value={recentStudents.length}
          subtitle="Kürzlich registriert"
          icon={Award}
          color="amber"
        />
      </div>

      {/* Analytics & Distribution Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Study Program Breakdown */}
        <div className="lg:col-span-1 p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <PieChart className="w-5 h-5 text-indigo-400" />
              Studenten nach Studiengang
            </h3>
          </div>
          
          <div className="space-y-3 pt-2">
            {Object.keys(studentsByStudyProgram).length === 0 ? (
              <p className="text-sm text-slate-500 italic">Keine Studiengänge vorhanden</p>
            ) : (
              Object.entries(studentsByStudyProgram).map(([program, count]) => {
                const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
                return (
                  <div key={program} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-300">{program}</span>
                      <span className="text-slate-400">{count} ({percentage}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recently Added Students Table */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-white">Zuletzt hinzugefügte Studenten</h3>
              <p className="text-xs text-slate-400">Neueste Registrierungen im System</p>
            </div>
            <button
              onClick={onNavigateToStudents}
              className="text-xs font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              Alle anzeigen &rarr;
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase font-semibold">
                <tr>
                  <th className="py-3 px-3">Name</th>
                  <th className="py-3 px-3">Matrikelnr.</th>
                  <th className="py-3 px-3">Studiengang</th>
                  <th className="py-3 px-3">Semester</th>
                  <th className="py-3 px-3 text-right">Aktion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {recentStudents.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-6 text-center text-slate-500">
                      Noch keine Studenten angelegt.
                    </td>
                  </tr>
                ) : (
                  recentStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-800/30 transition">
                      <td className="py-3 px-3 font-medium text-white">
                        {s.firstName} {s.lastName}
                      </td>
                      <td className="py-3 px-3 text-indigo-300 font-mono">{s.studentNumber}</td>
                      <td className="py-3 px-3 text-slate-300">{s.studyProgram}</td>
                      <td className="py-3 px-3 text-slate-400">{s.semester}. Semester</td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => onViewDetail(s)}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-medium text-[11px] transition"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
