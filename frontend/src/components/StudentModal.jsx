import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Save } from 'lucide-react';

export default function StudentModal({ isOpen, onClose, onSave, studentToEdit }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    studentNumber: '',
    studyProgram: 'Informatik',
    semester: 1,
    specialization: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (studentToEdit) {
      setFormData({
        firstName: studentToEdit.firstName || '',
        lastName: studentToEdit.lastName || '',
        email: studentToEdit.email || '',
        studentNumber: studentToEdit.studentNumber || '',
        studyProgram: studentToEdit.studyProgram || 'Informatik',
        semester: studentToEdit.semester || 1,
        specialization: studentToEdit.specialization || ''
      });
    } else {
      // Auto-generate a neat matrikelnummer suggestion for new students
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        studentNumber: `STU-2026-${randomNum}`,
        studyProgram: 'Informatik',
        semester: 1,
        specialization: ''
      });
    }
    setErrors({});
  }, [studentToEdit, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.firstName.trim()) errs.firstName = 'Vorname ist erforderlich';
    if (!formData.lastName.trim()) errs.lastName = 'Nachname ist erforderlich';
    if (!formData.email.trim()) {
      errs.email = 'E-Mail ist erforderlich';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Bitte eine gültige E-Mail eingeben';
    }
    if (!formData.studentNumber.trim()) {
      errs.studentNumber = 'Matrikelnummer ist erforderlich';
    }
    if (!formData.studyProgram.trim()) errs.studyProgram = 'Studiengang wählen';
    if (!formData.semester || formData.semester < 1 || formData.semester > 25) {
      errs.semester = 'Semester muss zwischen 1 und 25 liegen';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(formData, setErrors);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg glass-modal rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            {studentToEdit ? 'Student bearbeiten' : 'Neuen Student anlegen'}
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          
          {/* Vorname & Nachname */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Vorname *</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className={`w-full bg-slate-900 border ${
                  errors.firstName ? 'border-rose-500' : 'border-slate-700'
                } rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500`}
                placeholder="z.B. Alexander"
              />
              {errors.firstName && <p className="text-rose-400 text-[11px] mt-1">{errors.firstName}</p>}
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Nachname *</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className={`w-full bg-slate-900 border ${
                  errors.lastName ? 'border-rose-500' : 'border-slate-700'
                } rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500`}
                placeholder="z.B. Weber"
              />
              {errors.lastName && <p className="text-rose-400 text-[11px] mt-1">{errors.lastName}</p>}
            </div>
          </div>

          {/* Email & Matrikelnummer */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">E-Mail Adresse *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full bg-slate-900 border ${
                  errors.email ? 'border-rose-500' : 'border-slate-700'
                } rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500`}
                placeholder="a.weber@campus.de"
              />
              {errors.email && <p className="text-rose-400 text-[11px] mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Matrikelnummer *</label>
              <input
                type="text"
                value={formData.studentNumber}
                onChange={(e) => setFormData({ ...formData, studentNumber: e.target.value })}
                className={`w-full bg-slate-900 border ${
                  errors.studentNumber ? 'border-rose-500' : 'border-slate-700'
                } rounded-xl px-3 py-2 font-mono text-indigo-300 focus:outline-none focus:border-indigo-500`}
                placeholder="STU-2026-1001"
              />
              {errors.studentNumber && <p className="text-rose-400 text-[11px] mt-1">{errors.studentNumber}</p>}
            </div>
          </div>

          {/* Studiengang & Semester */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Studiengang *</label>
              <select
                value={formData.studyProgram}
                onChange={(e) => setFormData({ ...formData, studyProgram: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
              >
                <option value="Informatik">Informatik</option>
                <option value="Wirtschaftsinformatik">Wirtschaftsinformatik</option>
                <option value="Medieninformatik">Medieninformatik</option>
                <option value="Elektrotechnik">Elektrotechnik</option>
                <option value="Data Science">Data Science</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Semester *</label>
              <input
                type="number"
                min="1"
                max="25"
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) || 1 })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
              />
              {errors.semester && <p className="text-rose-400 text-[11px] mt-1">{errors.semester}</p>}
            </div>
          </div>

          {/* Schwerpunkt */}
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Schwerpunkt (Optional)</label>
            <input
              type="text"
              value={formData.specialization}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
              placeholder="z.B. Software Engineering, AI & Data"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold transition"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl font-semibold shadow flex items-center gap-2 transition"
            >
              <Save className="w-4 h-4" />
              Speichern
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
