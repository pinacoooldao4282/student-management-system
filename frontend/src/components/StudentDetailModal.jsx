import React from 'react';
import { X, Mail, GraduationCap, Calendar, Hash, Tag, Clock, CheckCircle } from 'lucide-react';

export default function StudentDetailModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md glass-modal rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden">
        
        {/* Top Header Banner */}
        <div className="relative bg-gradient-to-r from-indigo-900/80 to-violet-900/80 p-6 text-center border-b border-indigo-500/20">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-1 rounded-lg bg-slate-900/50 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 mx-auto flex items-center justify-center text-white font-extrabold text-2xl shadow-xl ring-4 ring-indigo-400/20 mb-3">
            {student.firstName[0]}{student.lastName[0]}
          </div>

          <h3 className="text-xl font-bold text-white">
            {student.firstName} {student.lastName}
          </h3>
          <p className="text-xs text-indigo-300 font-mono mt-1">
            Matrikelnummer: {student.studentNumber}
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 text-xs">
          
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                Studiengang
              </span>
              <p className="font-bold text-slate-100">{student.studyProgram}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                Semester
              </span>
              <p className="font-bold text-slate-100">{student.semester}. Semester</p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <span className="text-slate-500 font-medium flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-violet-400" />
              E-Mail Adresse
            </span>
            <p className="font-bold text-slate-100">{student.email}</p>
          </div>

          {student.specialization && (
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                Schwerpunkt
              </span>
              <p className="font-bold text-slate-100">{student.specialization}</p>
            </div>
          )}

          {student.createdAt && (
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Registriert am
              </span>
              <p className="text-slate-300 font-mono">
                {new Date(student.createdAt).toLocaleDateString('de-DE', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          )}

          {/* Close Button */}
          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold text-xs transition"
            >
              Schließen
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
