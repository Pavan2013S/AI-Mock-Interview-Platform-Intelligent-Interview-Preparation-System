package com.AI.Mock.Interiview.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.AI.Mock.Interiview.entity.Question;
import com.AI.Mock.Interiview.service.QuestionService;

@RestController
@RequestMapping("/api/question")
@CrossOrigin(origins = "http://localhost:5173")
public class QuestionController {

    @Autowired
    private QuestionService questionService;


    // =====================================================
    // GET ALL QUESTIONS
    // =====================================================

    @GetMapping
    public List<Question> getAllQuestions() {

        return questionService.getAllQuestions();
    }


    // =====================================================
    // GET QUESTION BY ID
    // =====================================================

    @GetMapping("/{id}")
    public Question getQuestion(
            @PathVariable Long id) {

        return questionService.getQuestionById(id);
    }


    // =====================================================
    // ADD QUESTION
    // =====================================================

    @PostMapping("/save")
    public Question saveQuestion(
            @RequestBody Question question) {

        return questionService.saveQuestion(question);
    }


    // =====================================================
    // UPDATE QUESTION
    // =====================================================

    @PutMapping("/update/{id}")
    public Question updateQuestion(
            @PathVariable Long id,
            @RequestBody Question question) {

        return questionService.updateQuestion(
                id,
                question
        );
    }


    // =====================================================
    // DELETE QUESTION
    // =====================================================

    @DeleteMapping("/delete/{id}")
    public String deleteQuestion(
            @PathVariable Long id) {

        return questionService.deleteQuestion(id);
    }


    // =====================================================
    // GET QUESTIONS BY COMPANY
    // =====================================================

    @GetMapping("/company/{company}")
    public List<Question> getCompanyQuestions(
            @PathVariable String company) {

        return questionService
                .getQuestionsByCompany(company);
    }


    // =====================================================
    // RANDOM QUESTIONS FOR COMPANY
    // =====================================================

    @GetMapping("/company/{company}/random/{count}")
    public List<Question> getRandomCompanyQuestions(
            @PathVariable String company,
            @PathVariable int count) {

        return questionService
                .getRandomCompanyQuestions(
                        company,
                        count
                );
    }


    // =====================================================
    // COMPANY INTERVIEW QUESTIONS ONLY
    // =====================================================

    @GetMapping("/company/{company}/interview")
    public List<Question> getCompanyInterviewQuestions(
            @PathVariable String company) {

        return questionService
                .getCompanyQuestions(company);
    }


    // =====================================================
    // RANDOM COMPANY INTERVIEW QUESTIONS
    // =====================================================

    @GetMapping("/company/{company}/interview/random/{count}")
    public List<Question> getRandomCompanyInterviewQuestions(
            @PathVariable String company,
            @PathVariable int count) {

        return questionService
                .getRandomCompanyQuestionsOnly(
                        company,
                        count
                );
    }


    // =====================================================
    // QUESTIONS BY CATEGORY
    // =====================================================

    @GetMapping("/category/{category}")
    public List<Question> getQuestionsByCategory(
            @PathVariable String category) {

        return questionService
                .getQuestionsByCategory(category);
    }


    // =====================================================
    // GENERAL QUESTIONS
    // =====================================================

    @GetMapping("/general")
    public List<Question> getGeneralQuestions() {

        return questionService
                .getGeneralQuestions();
    }
}