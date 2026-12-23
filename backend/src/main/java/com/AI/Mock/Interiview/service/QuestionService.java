package com.AI.Mock.Interiview.service;

import java.util.Collections;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.AI.Mock.Interiview.entity.Question;
import com.AI.Mock.Interiview.repository.QuestionRepository;

@Service
public class QuestionService {

    @Autowired
    private QuestionRepository questionRepository;


    // =====================================================
    // GET ALL QUESTIONS
    // =====================================================

    public List<Question> getAllQuestions() {

        return questionRepository.findAll();
    }


    // =====================================================
    // GET QUESTION BY ID
    // =====================================================

    public Question getQuestionById(Long id) {

        return questionRepository
                .findById(id)
                .orElse(null);
    }


    // =====================================================
    // ADD QUESTION
    // =====================================================

    public Question saveQuestion(Question question) {

        return questionRepository.save(question);
    }


    // =====================================================
    // UPDATE QUESTION
    // =====================================================

    public Question updateQuestion(
            Long id,
            Question question) {

        Question oldQuestion =
                questionRepository
                        .findById(id)
                        .orElse(null);

        if (oldQuestion != null) {

            oldQuestion.setQuestionText(
                    question.getQuestionText()
            );

            oldQuestion.setCategory(
                    question.getCategory()
            );

            oldQuestion.setDifficulty(
                    question.getDifficulty()
            );

            oldQuestion.setCompany(
                    question.getCompany()
            );

            oldQuestion.setQuestionType(
                    question.getQuestionType()
            );

            return questionRepository.save(oldQuestion);
        }

        return null;
    }


    // =====================================================
    // DELETE QUESTION
    // =====================================================

    public String deleteQuestion(Long id) {

        if (!questionRepository.existsById(id)) {

            return "Question Not Found";
        }

        questionRepository.deleteById(id);

        return "Question Deleted Successfully";
    }


    // =====================================================
    // GET ALL QUESTIONS FOR COMPANY
    // =====================================================

    public List<Question> getQuestionsByCompany(
            String company) {

        return questionRepository.findByCompany(company);
    }


    // =====================================================
    // GET RANDOM QUESTIONS FOR COMPANY
    // =====================================================

    public List<Question> getRandomCompanyQuestions(
            String company,
            int count) {

        List<Question> questions =
                questionRepository.findByCompany(company);

        Collections.shuffle(questions);

        if (questions.size() <= count) {

            return questions;
        }

        return questions.subList(0, count);
    }


    // =====================================================
    // GET COMPANY INTERVIEW QUESTIONS ONLY
    // =====================================================

    public List<Question> getCompanyQuestions(
            String company) {

        return questionRepository
                .findByCompanyAndQuestionType(
                        company,
                        "COMPANY"
                );
    }


    // =====================================================
    // GET RANDOM COMPANY INTERVIEW QUESTIONS
    // =====================================================

    public List<Question> getRandomCompanyQuestionsOnly(
            String company,
            int count) {

        List<Question> questions =
                questionRepository
                        .findByCompanyAndQuestionType(
                                company,
                                "COMPANY"
                        );

        Collections.shuffle(questions);

        if (questions.size() <= count) {

            return questions;
        }

        return questions.subList(0, count);
    }


    // =====================================================
    // GET QUESTIONS BY CATEGORY
    // =====================================================

    public List<Question> getQuestionsByCategory(
            String category) {

        return questionRepository
                .findByCategory(category);
    }


    // =====================================================
    // GET GENERAL QUESTIONS
    // =====================================================

    public List<Question> getGeneralQuestions() {

        return questionRepository
                .findByQuestionType("GENERAL");
    }
}