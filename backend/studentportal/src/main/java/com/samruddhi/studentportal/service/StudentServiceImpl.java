package com.samruddhi.studentportal.service;

import com.samruddhi.studentportal.model.Student;
import com.samruddhi.studentportal.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentServiceImpl implements StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @Override
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
    }

    @Override
    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    @Override
    public Student updateStudent(Long id, Student updatedStudent) {
        Student student = getStudentById(id);
        student.setName(updatedStudent.getName());
        student.setEmail(updatedStudent.getEmail());
        student.setMath(updatedStudent.getMath());
        student.setEnglish(updatedStudent.getEnglish());
        student.setScience(updatedStudent.getScience());
        return studentRepository.save(student);
    }

    @Override
    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }

    @Override
    public Student getStudentByRollNumber(int rollNumber) {
        return studentRepository.findByRollNumber(rollNumber)
            .orElseThrow(() -> new RuntimeException("Student not found with roll number: " + rollNumber));
    }
}
