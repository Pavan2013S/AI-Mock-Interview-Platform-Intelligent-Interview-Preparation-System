package com.AI.Mock.Interiview.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.AI.Mock.Interiview.ai.OpenAIService;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:5173")
public class AIController {

    @Autowired
    private OpenAIService openAIService;

    // Generate Interview Questions
    @GetMapping("/questions")
    public String generateQuestions(
            @RequestParam String company,
            @RequestParam String skill,
            @RequestParam String level) {

        return openAIService.generateInterviewQuestions(company, skill, level);
    }

    // Analyze Resume
    @PostMapping("/resume")
    public String analyzeResume(@RequestBody String resumeText) {

        return openAIService.analyzeResume(resumeText);
    }

    // Evaluate Interview
    @PostMapping("/evaluate")
    public String evaluateInterview(@RequestBody String answers) {

        return openAIService.evaluateInterview(answers);
    }

}