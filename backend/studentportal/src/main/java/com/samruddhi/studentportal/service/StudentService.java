package com.samruddhi.studentportal.service;

import com.samruddhi.studentportal.model.Student;
import java.util.List;

public interface StudentService {
    List<Student> getAllStudents();
    Student getStudentById(Long id);
    Student createStudent(Student student);
    Student updateStudent(Long id, Student student);
    void deleteStudent(Long id);
    Student getStudentByRollNumber(int rollNumber);
}
