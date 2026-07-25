package com.campus.studentmanager.config;

import com.campus.studentmanager.model.Student;
import com.campus.studentmanager.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final StudentRepository studentRepository;

    public DataInitializer(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public void run(String... args) {
        if (studentRepository.count() == 0) {
            List<Student> sampleStudents = Arrays.asList(
                    new Student("Alexander", "Weber", "a.weber@campus.de", "STU-2026-1001", "Informatik", 4, "Software Engineering"),
                    new Student("Sophie", "Müller", "s.mueller@campus.de", "STU-2026-1002", "Wirtschaftsinformatik", 6, "Data Analytics"),
                    new Student("Maximilian", "Schmidt", "m.schmidt@campus.de", "STU-2026-1003", "Informatik", 2, "Cyber Security"),
                    new Student("Emma", "Fischer", "e.fischer@campus.de", "STU-2026-1004", "Medieninformatik", 3, "UX/UI Design"),
                    new Student("Lukas", "Wagner", "l.wagner@campus.de", "STU-2026-1005", "Elektrotechnik", 5, "Embedded Systems"),
                    new Student("Laura", "Becker", "l.becker@campus.de", "STU-2026-1006", "Data Science", 1, "Künstliche Intelligenz"),
                    new Student("Felix", "Hoffmann", "f.hoffmann@campus.de", "STU-2026-1007", "Informatik", 5, "Cloud Architectures"),
                    new Student("Hannah", "Schäfer", "h.schaefer@campus.de", "STU-2026-1008", "Wirtschaftsinformatik", 3, "IT-Consulting")
            );

            studentRepository.saveAll(sampleStudents);
            System.out.println(">>> DataInitializer: 8 Beispiel-Studenten erfolgreich angelegt.");
        }
    }
}
