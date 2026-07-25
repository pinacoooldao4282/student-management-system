import React from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, student }) {
  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md glass-modal rounded-2xl border border-rose-500/30 shadow-2xl overflow-hidden p-6 space-y-4 text-center">
        
        <div className="w-14 h-14 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 mx-auto flex items-center justify-center">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <div>
          <h3 className="text-lg font-bold text-white">Student löschen?</h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Bist du sicher, dass du den Studenten <strong className="text-slate-200">{student.firstName} {student.lastName}</strong> ({student.studentNumber}) unwiderruflich aus dem System entfernen möchtest?
          </p>
        </div>

        <div className="pt-3 flex items-center justify-center gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition"
          >
            Abbrechen
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/20 flex items-center gap-2 transition"
          >
            <Trash2 className="w-4 h-4" />
            Endgültig löschen
          </button>
        </div>

      </div>
    </div>
  );
}
