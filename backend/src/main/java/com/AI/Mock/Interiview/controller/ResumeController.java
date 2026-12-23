package com.AI.Mock.Interiview.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeController {

    @PostMapping("/upload")
    public String uploadResume() {

        return "Resume Uploaded Successfully";
    }

}