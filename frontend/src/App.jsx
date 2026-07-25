import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import StudentDirectory from './components/StudentDirectory';
import ApiDocsView from './components/ApiDocsView';
import StudentModal from './components/StudentModal';
import StudentDetailModal from './components/StudentDetailModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Toast from './components/Toast';
import { studentService } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'students' | 'api-docs'
  
  // Data States
  const [students, setStudents] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [isMock, setIsMock] = useState(false);
  const [loading, setLoading] = useState(true);

  // Filter & Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('Alle Studiengänge');
  const [selectedSemester, setSelectedSemester] = useState('');

  // Modals & Selection States
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);
  
  const [selectedDetailStudent, setSelectedDetailStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);

  // Toast Notification
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Fetch Students & Stats
  const loadData = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchQuery) params.query = searchQuery;
      if (selectedProgram && selectedProgram !== 'Alle Studiengänge') params.studyProgram = selectedProgram;
      if (selectedSemester) {
        params.minSemester = selectedSemester;
        params.maxSemester = selectedSemester;
      }

      const [studentsRes, statsRes] = await Promise.all([
        studentService.getAllStudents(params),
        studentService.getDashboardStats()
      ]);

      setStudents(studentsRes.data);
      setDashboardStats(statsRes.data);
      setIsMock(studentsRes.isMock || statsRes.isMock);
    } catch (err) {
      console.error("Fehler beim Laden der Daten:", err);
      showToast("Fehler beim Abrufen der Studenten-Daten", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [searchQuery, selectedProgram, selectedSemester]);

  // Handle Save Student (Create or Update)
  const handleSaveStudent = async (formData, setFieldErrors) => {
    try {
      if (studentToEdit) {
        await studentService.updateStudent(studentToEdit.id, formData);
        showToast(`Student ${formData.firstName} ${formData.lastName} erfolgreich aktualisiert!`);
      } else {
        await studentService.createStudent(formData);
        showToast(`Student ${formData.firstName} ${formData.lastName} erfolgreich angelegt!`);
      }
      setIsStudentModalOpen(false);
      setStudentToEdit(null);
      loadData();
    } catch (error) {
      if (error.response && error.response.data) {
        const errorData = error.response.data;
        if (errorData.fieldErrors) {
          setFieldErrors(errorData.fieldErrors);
        }
        showToast(errorData.message || "Fehler beim Speichern des Studenten", "error");
      } else {
        // Fallback for mock client state
        if (studentToEdit) {
          setStudents(prev => prev.map(s => s.id === studentToEdit.id ? { ...s, ...formData } : s));
          showToast(`Student ${formData.firstName} ${formData.lastName} (Demo) aktualisiert!`);
        } else {
          const newStudent = { id: Date.now(), ...formData, createdAt: new Date().toISOString() };
          setStudents(prev => [newStudent, ...prev]);
          showToast(`Student ${formData.firstName} ${formData.lastName} (Demo) angelegt!`);
        }
        setIsStudentModalOpen(false);
        setStudentToEdit(null);
      }
    }
  };

  // Handle Delete Student
  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;
    try {
      await studentService.deleteStudent(studentToDelete.id);
      showToast(`Student ${studentToDelete.firstName} ${studentToDelete.lastName} wurde gelöscht.`);
    } catch (error) {
      // Mock fallback
      setStudents(prev => prev.filter(s => s.id !== studentToDelete.id));
      showToast(`Student ${studentToDelete.firstName} ${studentToDelete.lastName} (Demo) gelöscht.`);
    } finally {
      setStudentToDelete(null);
      loadData();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      
      {/* Top Navigation */}
      <Navbar
        isMock={isMock}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAddModal={() => {
          setStudentToEdit(null);
          setIsStudentModalOpen(true);
        }}
      />

      {/* Main Layout (Sidebar + Content Body) */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Content View */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              stats={dashboardStats}
              onNavigateToStudents={() => setActiveTab('students')}
              onOpenAddModal={() => {
                setStudentToEdit(null);
                setIsStudentModalOpen(true);
              }}
              onViewDetail={(student) => setSelectedDetailStudent(student)}
            />
          )}

          {activeTab === 'students' && (
            <StudentDirectory
              students={students}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedProgram={selectedProgram}
              setSelectedProgram={setSelectedProgram}
              selectedSemester={selectedSemester}
              setSelectedSemester={setSelectedSemester}
              onOpenAddModal={() => {
                setStudentToEdit(null);
                setIsStudentModalOpen(true);
              }}
              onViewDetail={(student) => setSelectedDetailStudent(student)}
              onEdit={(student) => {
                setStudentToEdit(student);
                setIsStudentModalOpen(true);
              }}
              onDelete={(student) => setStudentToDelete(student)}
            />
          )}

          {activeTab === 'api-docs' && <ApiDocsView />}
        </main>

      </div>

      {/* Modals & Toasts */}
      <StudentModal
        isOpen={isStudentModalOpen}
        onClose={() => {
          setIsStudentModalOpen(false);
          setStudentToEdit(null);
        }}
        onSave={handleSaveStudent}
        studentToEdit={studentToEdit}
      />

      <StudentDetailModal
        student={selectedDetailStudent}
        onClose={() => setSelectedDetailStudent(null)}
      />

      <DeleteConfirmModal
        isOpen={!!studentToDelete}
        student={studentToDelete}
        onClose={() => setStudentToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />

    </div>
  );
}
