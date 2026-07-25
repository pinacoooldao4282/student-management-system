package com.campus.studentmanager.repository;

import com.campus.studentmanager.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByEmail(String email);

    Optional<Student> findByStudentNumber(String studentNumber);

    boolean existsByEmail(String email);

    boolean existsByStudentNumber(String studentNumber);

    @Query("SELECT s FROM Student s WHERE " +
           "(:query IS NULL OR :query = '' OR LOWER(s.firstName) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.lastName) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.email) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(s.studentNumber) LIKE LOWER(CONCAT('%', :query, '%'))) AND " +
           "(:studyProgram IS NULL OR :studyProgram = '' OR s.studyProgram = :studyProgram) AND " +
           "(:minSemester IS NULL OR s.semester >= :minSemester) AND " +
           "(:maxSemester IS NULL OR s.semester <= :maxSemester) " +
           "ORDER BY s.createdAt DESC")
    List<Student> filterStudents(
            @Param("query") String query,
            @Param("studyProgram") String studyProgram,
            @Param("minSemester") Integer minSemester,
            @Param("maxSemester") Integer maxSemester
    );

    @Query("SELECT AVG(s.semester) FROM Student s")
    Double getAverageSemester();

    @Query("SELECT s.studyProgram, COUNT(s) FROM Student s GROUP BY s.studyProgram")
    List<Object[]> countStudentsByStudyProgram();

    List<Student> findTop5ByOrderByCreatedAtDesc();
}
