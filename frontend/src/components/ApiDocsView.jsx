import React from 'react';
import { Code, Database, Terminal, Server, CheckCircle, ExternalLink } from 'lucide-react';

export default function ApiDocsView() {
  const endpoints = [
    { method: 'GET', path: '/api/v1/students', desc: 'Alle Studenten abrufen (unterstützt Suche query, studyProgram, minSemester, maxSemester)' },
    { method: 'GET', path: '/api/v1/students/{id}', desc: 'Einzelnen Studenten anhand der ID abrufen' },
    { method: 'POST', path: '/api/v1/students', desc: 'Neuen Studenten mit DTO-Validierung anlegen (HTTP 201 Created)' },
    { method: 'PUT', path: '/api/v1/students/{id}', desc: 'Bestehenden Studenten aktualisieren' },
    { method: 'DELETE', path: '/api/v1/students/{id}', desc: 'Studenten anhand der ID löschen (HTTP 24 No Content)' },
    { method: 'GET', path: '/api/v1/dashboard/stats', desc: 'Kennzahlen für Dashboard abrufen (Gesamtanzahl, Ø Semester, Studiengang-Verteilung)' },
  ];

  return (
    <div className="space-y-8 max-w-4xl">
      
      {/* Title */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-2">
        <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
          <Terminal className="w-4 h-4" />
          <span>Portfolio Technical Documentation</span>
        </div>
        <h2 className="text-2xl font-bold text-white">REST API Endpunkte & Backend Spezifikation</h2>
        <p className="text-xs text-slate-400 leading-relaxed">
          Das Spring Boot 3 Backend folgt einer sauberen N-Tier Architektur (Controller &rarr; Service &rarr; Repository &rarr; JPA &rarr; PostgreSQL/H2) mit Bean-Validation, DTO-Mapping und globaler Exception-Behandlung.
        </p>
      </div>

      {/* Endpoints List */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-white">Verfügbare Endpunkte</h3>
        <div className="space-y-3">
          {endpoints.map((ep, idx) => (
            <div key={idx} className="p-4 rounded-xl glass-panel border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${
                  ep.method === 'GET' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                  ep.method === 'POST' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' :
                  ep.method === 'PUT' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                  'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  {ep.method}
                </span>
                <span className="font-mono text-sm font-semibold text-slate-100">{ep.path}</span>
              </div>
              <p className="text-xs text-slate-400 sm:text-right">{ep.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Database Schema */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Database className="w-5 h-5 text-indigo-400" />
          Datenbankschema (`students` Tabelle)
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-900 text-slate-400 uppercase border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Feldname</th>
                <th className="py-2.5 px-3">Typ</th>
                <th className="py-2.5 px-3">Constraint</th>
                <th className="py-2.5 px-3">Beschreibung</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              <tr><td className="py-2 px-3 text-indigo-300">id</td><td className="py-2 px-3">BIGINT</td><td className="py-2 px-3 text-amber-400">PRIMARY KEY</td><td>Auto-Increment ID</td></tr>
              <tr><td className="py-2 px-3 text-indigo-300">first_name</td><td className="py-2 px-3">VARCHAR(50)</td><td className="py-2 px-3 text-rose-400">NOT NULL</td><td>Vorname des Studenten</td></tr>
              <tr><td className="py-2 px-3 text-indigo-300">last_name</td><td className="py-2 px-3">VARCHAR(50)</td><td className="py-2 px-3 text-rose-400">NOT NULL</td><td>Nachname des Studenten</td></tr>
              <tr><td className="py-2 px-3 text-indigo-300">email</td><td className="py-2 px-3">VARCHAR(100)</td><td className="py-2 px-3 text-emerald-400">UNIQUE, NOT NULL</td><td>E-Mail Adresse</td></tr>
              <tr><td className="py-2 px-3 text-indigo-300">student_number</td><td className="py-2 px-3">VARCHAR(20)</td><td className="py-2 px-3 text-emerald-400">UNIQUE, NOT NULL</td><td>Matrikelnummer</td></tr>
              <tr><td className="py-2 px-3 text-indigo-300">study_program</td><td className="py-2 px-3">VARCHAR(50)</td><td className="py-2 px-3 text-rose-400">NOT NULL</td><td>Studiengang</td></tr>
              <tr><td className="py-2 px-3 text-indigo-300">semester</td><td className="py-2 px-3">INT</td><td className="py-2 px-3 text-rose-400">NOT NULL (1-25)</td><td>Fachsemester</td></tr>
              <tr><td className="py-2 px-3 text-indigo-300">specialization</td><td className="py-2 px-3">VARCHAR(100)</td><td className="py-2 px-3 text-slate-500">NULLABLE</td><td>Schwerpunkt / Vertiefung</td></tr>
              <tr><td className="py-2 px-3 text-indigo-300">created_at</td><td className="py-2 px-3">TIMESTAMP</td><td className="py-2 px-3 text-slate-500">AUTO</td><td>Erstellungszeitpunkt</td></tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
