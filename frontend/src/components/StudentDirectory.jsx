import React, { useState } from 'react';
import { Search, Filter, LayoutGrid, List, Plus, X } from 'lucide-react';
import StudentTable from './StudentTable';
import StudentGrid from './StudentGrid';

export default function StudentDirectory({
  students,
  searchQuery,
  setSearchQuery,
  selectedProgram,
  setSelectedProgram,
  selectedSemester,
  setSelectedSemester,
  onOpenAddModal,
  onViewDetail,
  onEdit,
  onDelete
}) {
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'

  const studyPrograms = [
    "Alle Studiengänge",
    "Informatik",
    "Wirtschaftsinformatik",
    "Medieninformatik",
    "Elektrotechnik",
    "Data Science"
  ];

  const hasActiveFilters = searchQuery || (selectedProgram && selectedProgram !== "Alle Studiengänge") || selectedSemester;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedProgram('Alle Studiengänge');
    setSelectedSemester('');
  };

  return (
    <div className="space-y-6">
      
      {/* Control Bar: Search & Filters */}
      <div className="p-4 rounded-2xl glass-panel border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Suche nach Name, E-Mail oder Matrikelnummer..."
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Dropdowns & View Controls */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Studiengang Filter */}
            <select
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              {studyPrograms.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>

            {/* Semester Filter */}
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="">Alle Semester</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((sem) => (
                <option key={sem} value={sem}>{sem}. Semester</option>
              ))}
            </select>

            {/* Reset Filters */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-xs text-rose-400 hover:text-rose-300 font-medium px-2 py-1 rounded bg-rose-500/10 border border-rose-500/20"
              >
                Filter zurücksetzen
              </button>
            )}

            {/* View Toggle */}
            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1">
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-lg text-xs font-medium transition ${
                  viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Tabellenansicht"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg text-xs font-medium transition ${
                  viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Kartenansicht"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            {/* Add Button */}
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow transition"
            >
              <Plus className="w-4 h-4" />
              Neu
            </button>
          </div>

        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>Gefundene Studenten: <strong className="text-white">{students.length}</strong></span>
      </div>

      {/* Content View */}
      {viewMode === 'table' ? (
        <StudentTable
          students={students}
          onViewDetail={onViewDetail}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ) : (
        <StudentGrid
          students={students}
          onViewDetail={onViewDetail}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}

    </div>
  );
}
