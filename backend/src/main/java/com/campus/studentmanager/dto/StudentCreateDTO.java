package com.campus.studentmanager.dto;

import jakarta.validation.constraints.*;

public class StudentCreateDTO {

    @NotBlank(message = "Vorname darf nicht leer sein")
    @Size(min = 2, max = 50, message = "Vorname muss zwischen 2 und 50 Zeichen lang sein")
    private String firstName;

    @NotBlank(message = "Nachname darf nicht leer sein")
    @Size(min = 2, max = 50, message = "Nachname muss zwischen 2 und 50 Zeichen lang sein")
    private String lastName;

    @NotBlank(message = "E-Mail darf nicht leer sein")
    @Email(message = "Bitte eine gültige E-Mail-Adresse eingeben")
    private String email;

    @NotBlank(message = "Matrikelnummer darf nicht leer sein")
    @Pattern(regexp = "^[A-Z0-9-]{4,20}$", message = "Matrikelnummer muss 4-20 Alphanumerische Zeichen enthalten (z.B. STU-2026-1001)")
    private String studentNumber;

    @NotBlank(message = "Studiengang darf nicht leer sein")
    private String studyProgram;

    @NotNull(message = "Semester darf nicht leer sein")
    @Min(value = 1, message = "Mindestsemester ist 1")
    @Max(value = 25, message = "Maximales Semester ist 25")
    private Integer semester;

    private String specialization;

    public StudentCreateDTO() {
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getStudentNumber() {
        return studentNumber;
    }

    public void setStudentNumber(String studentNumber) {
        this.studentNumber = studentNumber;
    }

    public String getStudyProgram() {
        return studyProgram;
    }

    public void setStudyProgram(String studyProgram) {
        this.studyProgram = studyProgram;
    }

    public Integer getSemester() {
        return semester;
    }

    public void setSemester(Integer semester) {
        this.semester = semester;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }
}
