import React from 'react';
import { Eye, Edit3, Trash2, Mail, GraduationCap, Hash } from 'lucide-react';

export default function StudentTable({ students, onViewDetail, onEdit, onDelete }) {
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
    <div className="overflow-x-auto rounded-2xl glass-panel border border-slate-800 shadow-xl">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 text-xs uppercase font-semibold tracking-wider">
          <tr>
            <th className="py-4 px-5">Student</th>
            <th className="py-4 px-5">Matrikelnummer</th>
            <th className="py-4 px-5">Studiengang</th>
            <th className="py-4 px-5">Semester</th>
            <th className="py-4 px-5">Schwerpunkt</th>
            <th className="py-4 px-5 text-right">Aktionen</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60">
          {students.map((student) => (
            <tr key={student.id} className="hover:bg-slate-800/40 transition-colors group">
              
              {/* Name & Email */}
              <td className="py-4 px-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                    {student.firstName[0]}{student.lastName[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-100 group-hover:text-indigo-400 transition">
                      {student.firstName} {student.lastName}
                    </p>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <Mail className="w-3 h-3 text-slate-500" />
                      {student.email}
                    </p>
                  </div>
                </div>
              </td>

              {/* Matrikelnummer */}
              <td className="py-4 px-5">
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  {student.studentNumber}
                </span>
              </td>

              {/* Studiengang */}
              <td className="py-4 px-5 text-slate-300 font-medium">
                {student.studyProgram}
              </td>

              {/* Semester Badge */}
              <td className="py-4 px-5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  {student.semester}. Semester
                </span>
              </td>

              {/* Schwerpunkt */}
              <td className="py-4 px-5 text-slate-400 text-xs">
                {student.specialization || '—'}
              </td>

              {/* Action Buttons */}
              <td className="py-4 px-5 text-right">
                <div className="flex items-center justify-end gap-1.5">
                  <button
                    onClick={() => onViewDetail(student)}
                    title="Details anzeigen"
                    className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onEdit(student)}
                    title="Bearbeiten"
                    className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 rounded-lg transition"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(student)}
                    title="Löschen"
                    className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
