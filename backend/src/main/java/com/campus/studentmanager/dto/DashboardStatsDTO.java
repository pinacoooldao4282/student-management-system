package com.campus.studentmanager.dto;

import java.util.List;
import java.util.Map;

public class DashboardStatsDTO {

    private long totalStudents;
    private double averageSemester;
    private Map<String, Long> studentsByStudyProgram;
    private List<StudentResponseDTO> recentStudents;

    public DashboardStatsDTO() {
    }

    public DashboardStatsDTO(long totalStudents, double averageSemester, Map<String, Long> studentsByStudyProgram, List<StudentResponseDTO> recentStudents) {
        this.totalStudents = totalStudents;
        this.averageSemester = averageSemester;
        this.studentsByStudyProgram = studentsByStudyProgram;
        this.recentStudents = recentStudents;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public double getAverageSemester() {
        return averageSemester;
    }

    public void setAverageSemester(double averageSemester) {
        this.averageSemester = averageSemester;
    }

    public Map<String, Long> getStudentsByStudyProgram() {
        return studentsByStudyProgram;
    }

    public void setStudentsByStudyProgram(Map<String, Long> studentsByStudyProgram) {
        this.studentsByStudyProgram = studentsByStudyProgram;
    }

    public List<StudentResponseDTO> getRecentStudents() {
        return recentStudents;
    }

    public void setRecentStudents(List<StudentResponseDTO> recentStudents) {
        this.recentStudents = recentStudents;
    }
}
