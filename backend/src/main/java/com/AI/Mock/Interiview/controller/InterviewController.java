package com.AI.Mock.Interiview.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.AI.Mock.Interiview.dto.InterviewDTO;
import com.AI.Mock.Interiview.dto.InterviewAnswerDTO;
import com.AI.Mock.Interiview.entity.Interview;
import com.AI.Mock.Interiview.entity.Question;
import com.AI.Mock.Interiview.service.InterviewService;

@RestController
@RequestMapping("/api/interview")
@CrossOrigin(origins = "http://localhost:5173")
public class InterviewController {

    @Autowired
    private InterviewService interviewService;


    // ================= START INTERVIEW =================

    @PostMapping("/start")
    public Interview startInterview(
            @RequestBody InterviewDTO dto) {

        return interviewService.startInterview(dto);
    }


    // ================= COMPANY QUESTIONS =================

    @GetMapping("/questions/{company}")
    public List<Question> getCompanyQuestions(
            @PathVariable String company) {

        return interviewService.getCompanyQuestions(
                company
        );
    }


    // ================= SUBMIT ANSWER =================

    @PostMapping("/answer")
    public String submitAnswer(
            @RequestBody InterviewAnswerDTO dto) {

        System.out.println(
                "Interview ID: " + dto.getInterviewId()
        );

        System.out.println(
                "Question: " + dto.getQuestion()
        );

        System.out.println(
                "Answer: " + dto.getAnswer()
        );

        return "Answer submitted successfully";
    }


    // ================= SUBMIT INTERVIEW =================

    @PostMapping("/submit")
    public String submitInterview() {

        return "Interview Submitted";
    }


    // ================= INTERVIEW HISTORY =================

    @GetMapping("/history/{userId}")
    public List<Interview> getInterviewHistory(
            @PathVariable Long userId) {

        return interviewService.getInterviewHistory(
                userId
        );
    }
}