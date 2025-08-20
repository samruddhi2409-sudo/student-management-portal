package com.samruddhi.studentportal.model;

import jakarta.persistence.*;

@Entity
@Table(name = "student")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "roll_number", unique = true)
    private int rollNumber;

    private String name;
    private String email;
    private int math;
    private int english;
    private int science;

    public Student() {}

    public Student(int rollNumber, String name, String email, int math, int english, int science) {
        this.rollNumber = rollNumber;
        this.name = name;
        this.email = email;
        this.math = math;
        this.english = english;
        this.science = science;
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public int getRollNumber() {
        return rollNumber;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public int getMath() {
        return math;
    }

    public int getEnglish() {
        return english;
    }

    public int getScience() {
        return science;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setRollNumber(int rollNumber) {
        this.rollNumber = rollNumber;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setMath(int math) {
        this.math = math;
    }

    public void setEnglish(int english) {
        this.english = english;
    }

    public void setScience(int science) {
        this.science = science;
    }
}
