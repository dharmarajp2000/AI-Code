package com.example.spring_backend;

import com.example.spring_backend.entity.Student;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@CrossOrigin("*")
public class HomeController {

    List<Student> students = new ArrayList<>();

    @GetMapping("/students")
    public List<Student> getStudents() {
        return students;
    }

    @PostMapping("/students")
    public Student addStudent(@RequestBody Student student) {

        students.add(student);

        return student;
    }
}