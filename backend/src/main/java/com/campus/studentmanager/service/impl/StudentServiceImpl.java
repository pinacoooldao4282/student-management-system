package com.campus.studentmanager.service.impl;

import com.campus.studentmanager.dto.DashboardStatsDTO;
import com.campus.studentmanager.dto.StudentCreateDTO;
import com.campus.studentmanager.dto.StudentResponseDTO;
import com.campus.studentmanager.dto.StudentUpdateDTO;
import com.campus.studentmanager.exception.DuplicateResourceException;
import com.campus.studentmanager.exception.ResourceNotFoundException;
import com.campus.studentmanager.model.Student;
import com.campus.studentmanager.repository.StudentRepository;
import com.campus.studentmanager.service.StudentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<StudentResponseDTO> getAllStudents(String query, String studyProgram, Integer minSemester, Integer maxSemester) {
        List<Student> students = studentRepository.filterStudents(query, studyProgram, minSemester, maxSemester);
        return students.stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public StudentResponseDTO getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student mit ID " + id + " wurde nicht gefunden"));
        return mapToResponseDTO(student);
    }

    @Override
    public StudentResponseDTO createStudent(StudentCreateDTO dto) {
        if (studentRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("Ein Student mit der E-Mail '" + dto.getEmail() + "' existiert bereits");
        }

        if (studentRepository.existsByStudentNumber(dto.getStudentNumber())) {
            throw new DuplicateResourceException("Ein Student mit der Matrikelnummer '" + dto.getStudentNumber() + "' existiert bereits");
        }

        Student student = new Student(
                dto.getFirstName(),
                dto.getLastName(),
                dto.getEmail(),
                dto.getStudentNumber(),
                dto.getStudyProgram(),
                dto.getSemester(),
                dto.getSpecialization()
        );

        Student savedStudent = studentRepository.save(student);
        return mapToResponseDTO(savedStudent);
    }

    @Override
    public StudentResponseDTO updateStudent(Long id, StudentUpdateDTO dto) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student mit ID " + id + " wurde nicht gefunden"));

        // Check if email changed and if new email already exists
        if (!student.getEmail().equalsIgnoreCase(dto.getEmail()) && studentRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("Ein Student mit der E-Mail '" + dto.getEmail() + "' existiert bereits");
        }

        // Check if student number changed and if new student number already exists
        if (!student.getStudentNumber().equalsIgnoreCase(dto.getStudentNumber()) && studentRepository.existsByStudentNumber(dto.getStudentNumber())) {
            throw new DuplicateResourceException("Ein Student mit der Matrikelnummer '" + dto.getStudentNumber() + "' existiert bereits");
        }

        student.setFirstName(dto.getFirstName());
        student.setLastName(dto.getLastName());
        student.setEmail(dto.getEmail());
        student.setStudentNumber(dto.getStudentNumber());
        student.setStudyProgram(dto.getStudyProgram());
        student.setSemester(dto.getSemester());
        student.setSpecialization(dto.getSpecialization());

        Student updatedStudent = studentRepository.save(student);
        return mapToResponseDTO(updatedStudent);
    }

    @Override
    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Student mit ID " + id + " wurde nicht gefunden");
        }
        studentRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardStatsDTO getDashboardStats() {
        long totalStudents = studentRepository.count();

        Double avgSemesterVal = studentRepository.getAverageSemester();
        double averageSemester = (avgSemesterVal != null) ? Math.round(avgSemesterVal * 10.0) / 10.0 : 0.0;

        List<Object[]> programCounts = studentRepository.countStudentsByStudyProgram();
        Map<String, Long> studentsByStudyProgram = new HashMap<>();
        for (Object[] row : programCounts) {
            String program = (String) row[0];
            Long count = (Long) row[1];
            studentsByStudyProgram.put(program, count);
        }

        List<StudentResponseDTO> recentStudents = studentRepository.findTop5ByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());

        return new DashboardStatsDTO(totalStudents, averageSemester, studentsByStudyProgram, recentStudents);
    }

    private StudentResponseDTO mapToResponseDTO(Student student) {
        StudentResponseDTO dto = new StudentResponseDTO();
        dto.setId(student.getId());
        dto.setFirstName(student.getFirstName());
        dto.setLastName(student.getLastName());
        dto.setEmail(student.getEmail());
        dto.setStudentNumber(student.getStudentNumber());
        dto.setStudyProgram(student.getStudyProgram());
        dto.setSemester(student.getSemester());
        dto.setSpecialization(student.getSpecialization());
        dto.setCreatedAt(student.getCreatedAt());
        dto.setUpdatedAt(student.getUpdatedAt());
        return dto;
    }
}
