import React from 'react';
import { Eye, Edit3, Trash2, Mail, GraduationCap, Calendar, Tag } from 'lucide-react';

export default function StudentGrid({ students, onViewDetail, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <GraduationCap className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <h4 className="text-base font-semibold text-slate-300">Keine Studenten gefunden</h4>
        <p className="text-xs text-slate-500 mt-1">Versuche deine Suchkriterien oder Filter anzupassen.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {students.map((student) => (
        <div
          key={student.id}
          className="p-5 rounded-2xl glass-panel border border-slate-800 glow-card flex flex-col justify-between space-y-4 group"
        >
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                {student.firstName[0]}{student.lastName[0]}
              </div>
              <div>
                <h4 className="font-bold text-slate-100 group-hover:text-indigo-400 transition">
                  {student.firstName} {student.lastName}
                </h4>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <Mail className="w-3 h-3 text-slate-500" />
                  {student.email}
                </p>
              </div>
            </div>
            <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              {student.studentNumber}
            </span>
          </div>

          {/* Details */}
          <div className="space-y-2 pt-2 border-t border-slate-800/60 text-xs">
            <div className="flex justify-between items-center text-slate-300">
              <span className="text-slate-400 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                Studiengang:
              </span>
              <span className="font-semibold">{student.studyProgram}</span>
            </div>

            <div className="flex justify-between items-center text-slate-300">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                Semester:
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 font-semibold border border-slate-700">
                {student.semester}. Semester
              </span>
            </div>

            {student.specialization && (
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-indigo-400" />
                  Schwerpunkt:
                </span>
                <span className="text-slate-400 truncate max-w-[150px]">{student.specialization}</span>
              </div>
            )}
          </div>

          {/* Card Actions */}
          <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between">
            <button
              onClick={() => onViewDetail(student)}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              <Eye className="w-3.5 h-3.5" />
              Profil ansehen
            </button>
            
            <div className="flex items-center gap-1">
              <button
                onClick={() => onEdit(student)}
                className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 rounded-lg transition"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(student)}
                className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
}
