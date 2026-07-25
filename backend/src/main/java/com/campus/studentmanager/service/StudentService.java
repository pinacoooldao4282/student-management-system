package com.campus.studentmanager.service;

import com.campus.studentmanager.dto.DashboardStatsDTO;
import com.campus.studentmanager.dto.StudentCreateDTO;
import com.campus.studentmanager.dto.StudentResponseDTO;
import com.campus.studentmanager.dto.StudentUpdateDTO;

import java.util.List;

public interface StudentService {

    List<StudentResponseDTO> getAllStudents(String query, String studyProgram, Integer minSemester, Integer maxSemester);

    StudentResponseDTO getStudentById(Long id);

    StudentResponseDTO createStudent(StudentCreateDTO dto);

    StudentResponseDTO updateStudent(Long id, StudentUpdateDTO dto);

    void deleteStudent(Long id);

    DashboardStatsDTO getDashboardStats();
}
