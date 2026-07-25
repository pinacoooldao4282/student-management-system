import axios from 'axios';

const API_BASE_URL = '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fallback Mock Data in case backend is offline during frontend presentation
const MOCK_STUDENTS = [
  { id: 1, firstName: "Alexander", lastName: "Weber", email: "a.weber@campus.de", studentNumber: "STU-2026-1001", studyProgram: "Informatik", semester: 4, specialization: "Software Engineering", createdAt: new Date().toISOString() },
  { id: 2, firstName: "Sophie", lastName: "Müller", email: "s.mueller@campus.de", studentNumber: "STU-2026-1002", studyProgram: "Wirtschaftsinformatik", semester: 6, specialization: "Data Analytics", createdAt: new Date().toISOString() },
  { id: 3, firstName: "Maximilian", lastName: "Schmidt", email: "m.schmidt@campus.de", studentNumber: "STU-2026-1003", studyProgram: "Informatik", semester: 2, specialization: "Cyber Security", createdAt: new Date().toISOString() },
  { id: 4, firstName: "Emma", lastName: "Fischer", email: "e.fischer@campus.de", studentNumber: "STU-2026-1004", studyProgram: "Medieninformatik", semester: 3, specialization: "UX/UI Design", createdAt: new Date().toISOString() },
  { id: 5, firstName: "Lukas", lastName: "Wagner", email: "l.wagner@campus.de", studentNumber: "STU-2026-1005", studyProgram: "Elektrotechnik", semester: 5, specialization: "Embedded Systems", createdAt: new Date().toISOString() },
  { id: 6, firstName: "Laura", lastName: "Becker", email: "l.becker@campus.de", studentNumber: "STU-2026-1006", studyProgram: "Data Science", semester: 1, specialization: "Künstliche Intelligenz", createdAt: new Date().toISOString() },
];

export const studentService = {
  // Fetch all students with optional search & filters
  getAllStudents: async (params = {}) => {
    try {
      const response = await api.get('/students', { params });
      return { data: response.data, isMock: false };
    } catch (error) {
      console.warn("Backend API not available, using client fallback mock data:", error);
      let filtered = [...MOCK_STUDENTS];
      if (params.query) {
        const q = params.query.toLowerCase();
        filtered = filtered.filter(s =>
          s.firstName.toLowerCase().includes(q) ||
          s.lastName.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q) ||
          s.studentNumber.toLowerCase().includes(q)
        );
      }
      if (params.studyProgram) {
        filtered = filtered.filter(s => s.studyProgram === params.studyProgram);
      }
      if (params.minSemester) {
        filtered = filtered.filter(s => s.semester >= Number(params.minSemester));
      }
      return { data: filtered, isMock: true };
    }
  },

  // Fetch single student by ID
  getStudentById: async (id) => {
    try {
      const response = await api.get(`/students/${id}`);
      return response.data;
    } catch (error) {
      return MOCK_STUDENTS.find(s => s.id === Number(id));
    }
  },

  // Create new student
  createStudent: async (studentData) => {
    const response = await api.post('/students', studentData);
    return response.data;
  },

  // Update existing student
  updateStudent: async (id, studentData) => {
    const response = await api.put(`/students/${id}`, studentData);
    return response.data;
  },

  // Delete student
  deleteStudent: async (id) => {
    await api.delete(`/students/${id}`);
  },

  // Get Dashboard Statistics
  getDashboardStats: async () => {
    try {
      const response = await api.get('/dashboard/stats');
      return { data: response.data, isMock: false };
    } catch (error) {
      const total = MOCK_STUDENTS.length;
      const avgSemester = MOCK_STUDENTS.reduce((acc, s) => acc + s.semester, 0) / total;
      const programMap = MOCK_STUDENTS.reduce((acc, s) => {
        acc[s.studyProgram] = (acc[s.studyProgram] || 0) + 1;
        return acc;
      }, {});

      return {
        data: {
          totalStudents: total,
          averageSemester: Math.round(avgSemester * 10) / 10,
          studentsByStudyProgram: programMap,
          recentStudents: MOCK_STUDENTS.slice(-4),
        },
        isMock: true,
      };
    }
  }
};
